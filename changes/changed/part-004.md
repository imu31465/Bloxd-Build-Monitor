# Changed — Bundle Modifications Report (Part 004 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `4 / 117` (**388** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/css/138.css` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/css/138.css` (1536 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a)

#### 395. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L6960-L6961` → after: `L2419-L2420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2419-L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2419-L2420) · [Before (L6960-L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L6960-L6961)

```diff
- .InventoryWrapper .Inventory .InvenBody {
-   align-items: stretch;
+ .ShopBody .ShopMenuBody .ShopItemsWrapper {
+   align-items: center;
```

#### 396. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L6963-L6965` → after: `L2422-L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2422-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2422-L2427) · [Before (L6963-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L6963-L6965)

```diff
-   gap: 2rem;
-   justify-content: center;
-   pointer-events: all
+   flex-direction: column;
+   height: 100%;
+   overflow-x: hidden;
+   overflow-y: auto;
+   position: relative;
+   width: 100%
```

#### 397. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L6968-L6985` → after: `L2430-L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2430-L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2430-L2438) · [Before (L6968-L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L6968-L6985)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .InventoryWrapper .Inventory .InvenBody {
-     --inven-portrait-chrome: 13rem;
-     --inven-portrait-room: calc(100dvh - max(var(--notchTop), 0.25rem) - var(--InGameHeaderRowsHeight, 2.5rem) - 0.25rem - var(--inven-portrait-chrome) - var(--inven-buttons-reach, 0px));
-     --inven-portrait-pair-cap: 0px;
-     --inven-portrait-item-dim: clamp(1.5rem, max((var(--inven-portrait-room) - max(max(calc(6rem + min(3rem, var(--notchBottom))), var(--touch-hotbar-open-keys-reach, 0px) + 0.5rem), calc(var(--touch-hotbar-bars-reach, 0px) + 0.5rem)))/13, min((var(--inven-portrait-room) - max(ca … [truncated]
-     --inven-item-dim: var(--inven-portrait-item-dim);
-     align-items: center;
-     align-self: safe center;
-     flex-direction: column;
-     gap: .5rem;
-     margin-bottom: calc(-1*clamp(0px, calc(max(max(calc(6rem + min(3rem, var(--notchBottom))), var(--touch-hotbar-open-keys-reach, 0px) + .5rem), calc(var(--touch-hotbar-bars-reach, 0px) + .5rem)) - max(calc(6rem + min(3rem, var(--notchBottom))), min(var(--touch-hotbar-open-keys- … [truncated]
-     min-height: 0
-   }
- 
-   html:not(.HudMove-hotbar):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .InventoryWrapper .Inventory .InvenBody {
- ... (2 more removed lines; see GitHub link above)
+ .ShopBody .ShopMenuBody .ShopItemsWrapper .ShopItemsInner {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   flex-shrink: 0;
+   padding: calc(5.5rem + var(--notchTop)) 0 1rem;
+   width: 100%
+ }
```

#### 398. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L6987-L6989` → after: `L2440-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2440-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2440-L2443) · [Before (L6987-L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L6987-L6989)

```diff
-   .InventoryWrapper .Inventory .InvenBody:has(.IronChestPasskeyEditorWrapper) {
-     --inven-portrait-chrome: 27rem
-   }
+ .ShopBody .ShopCategoryDescription {
+   box-sizing: border-box;
+   margin: 1rem 1rem 0;
+   padding: .5rem .75rem
```

#### 399. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L6992-L6993` → after: `L2446-L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2446-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2446-L2447) · [Before (L6992-L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L6992-L6993)

```diff
- .InventoryWrapper .Inventory .InvenBody .GridItemSlots {
-   grid-gap: .2rem;
+ .ShopBody .ShopItems {
+   grid-gap: 1rem;
```

#### 400. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L6995-L6996` → after: `L2449-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2449-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2449-L2455) · [Before (L6995-L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L6995-L6996)

```diff
-   gap: .2rem;
-   grid-template-columns: repeat(6, 1fr)
+   grid-template-columns: calc(50% - .5rem) calc(50% - .5rem);
+   grid-template-rows: auto;
+   max-width: 62rem;
+   padding: 1rem;
+   position: relative;
+   width: 100%;
+   z-index: 0
```

#### 401. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L6999-L7000` → after: `L2458-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2458-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2458-L2462) · [Before (L6999-L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L6999-L7000)

```diff
- .InventoryWrapper .Inventory .InvenBody .GridItemSlots.LeftSideItemSlots {
-   padding-right: 2rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems {
+     box-sizing: border-box;
+     grid-template-columns: minmax(0, 1fr)
+   }
```

#### 402. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7003-L7007` → after: `L2465-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2465-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2465-L2468) · [Before (L7003-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7003-L7007)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide {
-   align-items: flex-start;
-   background-color: var(--InventoryPanelColour, #303a59);
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
+ .ShopBody .ShopItems .ShopItem {
+   --boxBackground: #394980;
+   align-items: center;
+   animation-delay: .2s;
```

#### 403. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7009-L7011` → after: `L2470-L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2470-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2470-L2472) · [Before (L7009-L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7009-L7011)

```diff
-   flex-direction: column;
-   overflow: hidden;
-   padding: 1rem
+   gap: 1.2rem;
+   padding: 1rem;
+   position: relative
```

#### 404. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7015-L7016` → after: `L2476-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2476-L2477) · [Before (L7015-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7015-L7016)

```diff
-   .InventoryWrapper .Inventory .InvenBody .InvenLeftSide {
-     min-height: 0
+   .ShopBody .ShopItems .ShopItem {
+     flex-wrap: wrap
```

#### 405. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7020-L7030` → after: `L2481-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2481-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2481-L2482) · [Before (L7020-L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7020-L7030)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide .InvenLeftSideHeader {
-   color: #f2f2f2;
-   font-size: 1.5rem;
-   font-weight: 700;
-   text-align: center
- }
- 
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide .ChestItemSlotsWrapper {
-   display: flex;
-   flex-direction: row;
-   justify-content: center
+ .ShopBody .ShopItems .ShopItem:first-child {
+   animation-delay: .02s
```

#### 406. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7033-L7037` → after: `L2485-L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2485-L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2485-L2486) · [Before (L7033-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7033-L7037)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .InventoryWrapper .Inventory .InvenBody .InvenLeftSide .ChestItemSlotsWrapper {
-     align-items: center;
-     flex-direction: column
-   }
+ .ShopBody .ShopItems .ShopItem:nth-child(2) {
+   animation-delay: .04s
```

#### 407. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7040-L7044` → after: `L2489-L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2489-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2489-L2490) · [Before (L7040-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7040-L7044)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide .ChestItemSlots {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   justify-content: center
+ .ShopBody .ShopItems .ShopItem:nth-child(3) {
+   animation-delay: .06s
```

#### 408. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7047-L7051` → after: `L2493-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2493-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2493-L2494) · [Before (L7047-L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7047-L7051)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide .IronChestPasskeyEditorWrapper {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   justify-content: center
+ .ShopBody .ShopItems .ShopItem:nth-child(4) {
+   animation-delay: .08s
```

#### 409. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7054-L7056` → after: `L2497-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2497-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2497-L2498) · [Before (L7054-L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7054-L7056)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide .IronChestPasskeyEditor {
-   font-size: 1rem;
-   padding: .5rem 1rem
+ .ShopBody .ShopItems .ShopItem:nth-child(5) {
+   animation-delay: .1s
```

#### 410. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7059-L7060` → after: `L2501-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2501-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2501-L2502) · [Before (L7059-L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7059-L7060)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide .IronChestPasskeyEditor .IronChestPasskeyDigitInputWrapper {
-   margin: .3rem 1rem
+ .ShopBody .ShopItems .ShopItem:nth-child(6) {
+   animation-delay: .12s
```

#### 411. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7063-L7065` → after: `L2505-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2505-L2506) · [Before (L7063-L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7063-L7065)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide .IronChestPasskeyEditor .IronChestPasskeyInputConfirmButton {
-   margin-top: .5rem;
-   padding: .5rem 1.5rem
+ .ShopBody .ShopItems .ShopItem:nth-child(7) {
+   animation-delay: .14s
```

#### 412. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7068-L7071` → after: `L2509-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2509-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2509-L2510) · [Before (L7068-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7068-L7071)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideChestStandard {
-   --InventoryItemColor: #bf832e;
-   background-color: #a57027;
-   border: 1rem solid #e9e6e0
+ .ShopBody .ShopItems .ShopItem:nth-child(8) {
+   animation-delay: .16s
```

#### 413. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7074-L7077` → after: `L2513-L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2513-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2513-L2514) · [Before (L7074-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7074-L7077)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideChestIron {
-   --InventoryItemColor: #d6d1ca;
-   background-color: #c9c4bd;
-   border: 1rem solid #e9e6e0
+ .ShopBody .ShopItems .ShopItem:nth-child(9) {
+   animation-delay: .18s
```

#### 414. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7080-L7083` → after: `L2517-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2517-L2518) · [Before (L7080-L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7080-L7083)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideChestMoonstone {
-   --InventoryItemColor: #d5d6f2;
-   background-color: #cacbe6;
-   border: 1rem solid #e9e6e0
+ .ShopBody .ShopItems .ShopItem:nth-child(10) {
+   animation-delay: .2s
```

#### 415. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7086-L7089` → after: `L2521-L2523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2521-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2521-L2523) · [Before (L7086-L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7086-L7089)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideWoodEnchantingTable {
-   --InventoryItemColor: #c4a57c;
-   background: linear-gradient(#eee6da, #e2d4bf);
-   border: 1rem solid #9c784a
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInput {
+   --boxBackground: #838383;
+   cursor: default
```

#### 416. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7092-L7095` → after: `L2526-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2526-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2526-L2529) · [Before (L7092-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7092-L7095)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideStoneEnchantingTable {
-   --InventoryItemColor: #cccaca;
-   background: linear-gradient(#eee6da, #e2d4bf);
-   border: 1rem solid #a3a1a1
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInputCanBuy {
+   --boxBackground: #2e80ee;
+   cursor: pointer;
+   transition: --boxOffset .1s, background-color .1s
```

#### 417. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7098-L7101` → after: `L2532-L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2532-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2532-L2534) · [Before (L7098-L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7098-L7101)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideIronEnchantingTable {
-   --InventoryItemColor: #fcf9f0;
-   background: linear-gradient(#eee6da, #e2d4bf);
-   border: 1rem solid #e8e6e3
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInputSelected {
+   --boxEdgeColour: #ffb914;
+   --boxBackground: #2e80ee
```

#### 418. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7104-L7107` → after: `L2537-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2537-L2538) · [Before (L7104-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7104-L7107)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideGoldEnchantingTable {
-   --InventoryItemColor: #ffd280;
-   background: linear-gradient(#eee6da, #e2d4bf);
-   border: 1rem solid #f3aa24
+ .ShopBody .ShopItems .ShopItem.ShopItemNoInputSelected .ShopItemNoInputCost .BuyItemCostAndIcon {
+   background-color: #ffb914
```

#### 419. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7110-L7113` → after: `L2541-L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2541-L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2541-L2542) · [Before (L7110-L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7110-L7113)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideDiamondEnchantingTable {
-   --InventoryItemColor: #9ad1db;
-   background: linear-gradient(#eee6da, #e2d4bf);
-   border: 1rem solid #25abc1
+ .ShopBody .ShopItems .ShopItem.ShopItemEnchant {
+   cursor: pointer
```

#### 420. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7116-L7119` → after: `L2545-L2550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2545-L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2545-L2550) · [Before (L7116-L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7116-L7119)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideSalvagingTable {
-   --InventoryItemColor: #5d6363;
-   background: linear-gradient(#4d5353, #45454b);
-   border: 1rem solid #7c6034
+ .ShopBody .ShopItems .ShopItem .BuyItemCostAndIcon {
+   align-items: center;
+   display: flex;
+   gap: .2rem;
+   justify-content: center;
+   transition: background-color .1s
```

#### 421. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7122-L7123` → after: `L2553-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2553-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2553-L2558) · [Before (L7122-L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7122-L7123)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideHandCrafting {
-   --InventoryItemColor: var(--InventorySlotColour, #394980)
+ .ShopBody .ShopItems .ShopItem .BuyItemCostAndIcon .BuyItemIcon {
+   align-items: center;
+   display: flex;
+   height: 2.5rem;
+   justify-content: center;
+   width: 2.5rem
```

#### 422. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7126-L7129` → after: `L2561-L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2561-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2561-L2567) · [Before (L7126-L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7126-L7129)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideWorkbench {
-   --InventoryItemColor: #a9864f;
-   background: linear-gradient(#99773f, #8a6836);
-   border: 1rem solid #624928
+ .ShopBody .ShopItems .ShopItem .ShopItemLeft {
+   align-items: center;
+   display: flex;
+   font-size: 4rem;
+   justify-content: center;
+   line-height: 0;
+   text-align: center
```

#### 423. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7132-L7135` → after: `L2570-L2573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2570-L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2570-L2573) · [Before (L7132-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7132-L7135)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideArtisanBench {
-   --InventoryItemColor: #8e949a;
-   background: linear-gradient(#7e848a, #6e747a);
-   border: 1rem solid #7c6034
+ .ShopBody .ShopItems .ShopItem .ShopItemRight {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 424. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7138-L7141` → after: `L2576-L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2576-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2576-L2581) · [Before (L7138-L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7138-L7141)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideFurnace {
-   --InventoryItemColor: #8e949a;
-   background: linear-gradient(#7e848a, #6e747a);
-   border: 1rem solid #515559
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems .ShopItem .ShopItemRight {
+     flex: 1 1 8rem;
+     min-width: 0;
+     overflow-wrap: anywhere
+   }
```

#### 425. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7144-L7145` → after: `L2584-L2590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2584-L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2584-L2590) · [Before (L7144-L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7144-L7145)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSideFurnace .InvenLeftSideHeader {
-   color: #fcc41c
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemHeader {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   flex-grow: 1;
+   justify-content: flex-start;
+   text-align: start
```

#### 426. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7148-L7151` → after: `L2593-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2593-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2593-L2594) · [Before (L7148-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7148-L7151)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSidePotionTable {
-   --InventoryItemColor: #555b5b;
-   background: linear-gradient(#454b4b, #3d4343);
-   border: 1rem solid #2d3131
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemHeader .ShopItemHeaderTitle {
+   font-size: 1.4rem
```

#### 427. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7154-L7155` → after: `L2597-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2597-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2597-L2599) · [Before (L7154-L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7154-L7155)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenLeftSide.InvenLeftSidePotionTable .InvenLeftSideHeader {
-   color: #a4d40c
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemHeader .ShopItemHeaderDescription {
+   color: #d2d2d2;
+   font-size: 1.1rem
```

#### 428. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7158-L7159` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2602) · [Before (L7158-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7158-L7159)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenBodyRight {
-   --InventoryItemColor: var(--InventorySlotColour, #394980);
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer {
```

#### 429. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7165-L7168` → after: `L2605-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2605-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2605-L2607) · [Before (L7165-L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7165-L7168)

```diff
-   flex-direction: column;
-   flex-shrink: 0;
-   justify-content: center;
-   padding: 1rem
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: flex-start
```

#### 430. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7171-L7173` → after: `L2610-L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2610-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2610-L2613) · [Before (L7171-L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7171-L7173)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenBodyRight .ArmourItemSlots {
-   display: flex;
-   gap: .2rem
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput {
+     min-width: 0
+   }
```

#### 431. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7176-L7177` → after: `L2616-L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2616-L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2616-L2618) · [Before (L7176-L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7176-L7177)

```diff
- .InventoryWrapper .Inventory .InvenBody .InvenBodyRight .GridItemSlots {
-   margin: 1rem 0 0
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputText {
+   font-size: 1em;
+   padding: .4rem 0
```

#### 432. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7180-L7184` → after: `L2621-L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2621-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2621-L2625) · [Before (L7180-L7184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7180-L7184)

```diff
- .DraggedInvenItem {
-   align-items: center;
-   height: 4rem;
-   width: 4rem;
-   z-index: 17
+ @media(orientation:portrait)and (max-width:600px) {
+   .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputText {
+     box-sizing: border-box;
+     max-width: 100%
+   }
```

#### 433. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7187-L7194` → after: `L2628-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2628-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2628-L2629) · [Before (L7187-L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7187-L7194)

```diff
- .DraggedInvenItem,
- .InvenHoveredItemInfo {
-   display: flex;
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 0;
-   transform: translate(-1000px, -1000px)
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputDropdown {
+   position: relative
```

#### 434. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7197-L7207` → after: `L2632-L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2632-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2632-L2634) · [Before (L7197-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7197-L7207)

```diff
- .InvenHoveredItemInfo {
-   background-color: #22283b;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   color: #f2f2f2;
-   flex-direction: column;
-   font-size: 1.2rem;
-   max-width: 20rem;
-   padding: .4rem;
-   width: max-content;
-   z-index: 16
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ShopItemUserInput .ShopItemUserInputColor {
+   display: flex;
+   justify-content: center
```

#### 435. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7210-L7215` → after: `L2637-L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2637-L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2637-L2641) · [Before (L7210-L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7210-L7215)

```diff
- .InvenHoveredItemInfo.DraggedInvenItemName {
-   left: .5rem;
-   position: absolute;
-   top: 4.5rem;
-   transform: none;
-   z-index: 17
+ .ShopBody .ShopItems .ShopItem .ShopItemRight .ShopItemInputsContainer .ItemCostButton {
+   align-items: center;
+   display: flex;
+   font-size: 1.2rem;
+   justify-content: center
```

#### 436. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7218-L7221` → after: `L2644-L2649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2644-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2644-L2649) · [Before (L7218-L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7218-L7221)

```diff
- .InvenHoveredItemInfo .InvenHoveredItemInfoDescription {
-   color: #cfcfcf;
-   font-size: .8rem;
-   white-space: pre-line
+ .ShopBody .ShopItems .ShopItem .ShopItemNoInputCost {
+   display: flex;
+   flex-grow: 1;
+   flex-shrink: 0;
+   font-size: 1.4rem;
+   justify-content: flex-end
```

#### 437. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7224-L7226` → after: `L2652-L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2652-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2652-L2654) · [Before (L7224-L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7224-L7226)

```diff
- .InvenHoveredItemInfo .InvenHoveredItemInfoDescription .TextFromServerIngameItem {
-   position: relative;
-   top: .3rem
+ .ShopBody .ShopItems .ShopItem .ShopItemNoInputCost .BuyItemCostAndIcon {
+   background-color: hsla(0, 0%, 64%, .4);
+   padding: .2rem .5rem
```

#### 438. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7229-L7232` → after: `L2657-L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2657-L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2657-L2658) · [Before (L7229-L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7229-L7232)

```diff
- .LongHoldSplitInfoUI {
-   background-color: #22283b;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
+ .ShopBody .ShopItems .ShopItem .ShopItemEnchantInfo {
+   color: #f6f6f6;
```

#### 439. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7236-L7237` → after: `L2662-L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2662-L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2662-L2664) · [Before (L7236-L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7236-L7237)

```diff
-   height: 3rem;
-   justify-content: center;
+   left: 0;
+   max-width: 100%;
+   padding: .4rem;
```

#### 440. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7240-L7241` → after: `L2667-L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2667-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2667-L2669) · [Before (L7240-L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7240-L7241)

```diff
-   text-align: center;
-   width: 15rem;
+   text-align: start;
+   top: calc(100% + .4rem);
+   width: max-content;
```

#### 441. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7245-L7260` → after: `L2673-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2673-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2673-L2676) · [Before (L7245-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7245-L7260)

```diff
- .LongHoldSplitInfoUI .LongHoldSplitInfoUIInner {
-   align-items: center;
-   background-color: #2e80ee;
-   box-shadow: inset 0 .4rem 0 0 #4f94f1, inset 0 -.4rem 0 0 #2671d7;
-   display: flex;
-   height: 100%;
-   justify-content: center
- }
- 
- .LongHoldSplitInfoUI .LongHoldSplitInfoUIText {
-   left: 50%;
-   margin: auto;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   white-space: nowrap
+ .ShopBody .ShopItems .ShopItem .ShopItemEnchantInfo .ShopItemEnchantInfoDescription {
+   color: #d2d2d2;
+   font-size: .8rem;
+   white-space: pre-line
```

#### 442. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7263-L7265` → after: `L2679-L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2679-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2679-L2681) · [Before (L7263-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7263-L7265)

```diff
- .IronChestPasskeyInputScreen {
-   background-color: #c9c4bd;
-   border: 1rem solid #e9e6e0
+ .ShopBody .ShopItems .ShopItem .ShopItemEnchantInfo .ShopItemEnchantInfoDescription .TextFromServerIngameItem {
+   position: relative;
+   top: .3rem
```

#### 443. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7268` → after: `L2684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2684) · [Before (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7268)

```diff
- .IronChestPasskeyInput {
+ .ShopBlock {
```

#### 444. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7271-L7274` → after: `L2687-L2689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2687-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2687-L2689) · [Before (L7271-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7271-L7274)

```diff
-   flex-direction: column;
-   font-size: 2rem;
-   justify-content: center;
-   padding: 1rem 2rem
+   font-size: 5rem;
+   line-height: normal;
+   position: relative
```

#### 445. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7277-L7278` → after: `L2692-L2697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2692-L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2692-L2697) · [Before (L7277-L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7277-L7278)

```diff
- .IronChestPasskeyInput .IronChestPasskeyInputTitle {
-   padding: .3rem 1rem
+ .ShopPixelImage {
+   -ms-interpolation-mode: nearest-neighbor;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast
```

#### 446. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7281-L7283` → after: `L2700-L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2700-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2700-L2702) · [Before (L7281-L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7281-L7283)

```diff
- .IronChestPasskeyInput .GoldButton {
-   box-shadow: none;
-   margin: 0
+ .ShopSchematic .SchematicImageContainer {
+   height: 100%;
+   width: 100%
```

#### 447. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7286-L7290` → after: `L2705-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2705-L2706) · [Before (L7286-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7286-L7290)

```diff
- .IronChestPasskeyInput .IronChestPasskeyInputRow {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   justify-content: center
+ .ShopSchematic .SchematicImageContainer .LogoLoaderOuter {
+   border-color: #a4a4a4 #f6f6f6 #f6f6f6
```

#### 448. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7293-L7294` → after: `L2709-L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2709-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2709-L2714) · [Before (L7293-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7293-L7294)

```diff
- .IronChestPasskeyInput .IronChestPasskeyInputRow .IronChestPasskeyDigitInputWrapper {
-   margin: .6rem 1.5rem
+ .ShopSchematic .SchematicImageContainer .SchematicImage {
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: cover;
+   height: 100%;
+   width: 100%
```

#### 449. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7297-L7301` → after: `L2717-L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2717-L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2717-L2719) · [Before (L7297-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7297-L7301)

```diff
- .IronChestPasskeyInput .IronChestPasskeyInputRow .IronChestPasskeyDigitInputWrapper .IronChestPasskeyDigitInput {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   justify-content: center
+ .ShopSchematic .SchematicImageContainer .SchematicImageError {
+   color: #d2d2d2;
+   opacity: .4
```

#### 450. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7304-L7308` → after: `L2722-L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2722-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2722-L2723) · [Before (L7304-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7304-L7308)

```diff
- .IronChestPasskeyInput .IronChestPasskeyInputRow .IronChestPasskeyDigitInputWrapper .IronChestPasskeyDigitInput .IronChestPasskeyDigit {
-   align-items: center;
-   background-color: #838383;
-   border-left: 1px solid #000;
-   border-right: 1px solid #000;
+ .ShopBadgeContainer {
+   --tag-size: 2.75rem;
```

#### 451. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7311-L7313` → after: `L2727-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2727-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2727-L2730) · [Before (L7311-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7311-L7313)

```diff
-   justify-content: center;
-   padding: .3rem .5rem;
-   width: 100%
+   left: calc(var(--tag-size)/5*-1);
+   position: absolute;
+   top: calc(var(--tag-size)/5*-1);
+   z-index: 3
```

#### 452. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7316` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2733) · [Before (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7316)

```diff
- .IronChestPasskeyInput .IronChestPasskeyInputRow .IronChestPasskeyDigitInputWrapper .IronChestPasskeyDigitInput .IronChestPasskeyChangeDigitButton {
+ .ShopBadgeContainer .ShopBadgeMain {
```

#### 453. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7318-L7319` → after: `L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2735) · [Before (L7318-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7318-L7319)

```diff
-   border-bottom: 1px solid #000;
-   border-top: 1px solid #000;
+   box-shadow: 2.4px 2.4px 3.2px rgba(0, 0, 0, .15);
```

#### 454. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7321` → after: `L2737-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2737-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2737-L2738) · [Before (L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7321)

```diff
-   height: 100%;
+   font-size: 1.1rem;
+   font-weight: 700;
```

#### 455. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7323` → after: `L2740-L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2740-L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2740-L2744) · [Before (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7323)

```diff
-   width: 100%
+   min-height: calc(var(--tag-size)*.6);
+   overflow: hidden;
+   padding-left: calc(var(--tag-size)/5);
+   padding-right: calc(var(--tag-size)/4);
+   white-space: nowrap
```

#### 456. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7326-L7327` → after: `L2747-L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2747-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2747-L2748) · [Before (L7326-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7326-L7327)

```diff
- .IronChestPasskeyInput .IronChestPasskeyInputRow .IronChestPasskeyDigitInputWrapper .IronChestPasskeyDigitInput .IronChestPasskeyChangeDigitButton .ButtonBody {
-   padding: .3rem .5rem
+ .ShopBadgeContainer .ShopBadgeMain.lucky {
+   background: linear-gradient(125deg, #b3820e, #ffb914)
```

#### 457. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7330-L7331` → after: `L2751-L2752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2751-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2751-L2752) · [Before (L7330-L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7330-L7331)

```diff
- .IronChestPasskeyInput .IronChestPasskeyInputConfirmButton {
-   margin-top: 1rem
+ .ShopBadgeContainer .ShopBadgeMain.new {
+   background: linear-gradient(125deg, #14924c, #1dd06d)
```

#### 458. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7334-L7338` → after: `L2755-L2756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2755-L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2755-L2756) · [Before (L7334-L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7334-L7338)

```diff
- .EnchantingTable {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem
+ .ShopBadgeContainer .ShopBadgeMain .IndividualText {
+   display: block
```

#### 459. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7341-L7342` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2759) · [Before (L7341-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7341-L7342)

```diff
- .EnchantingTable .EnchantingTableBody {
-   align-items: stretch;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
```

#### 460. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7344-L7346` → after: `L2761-L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2761-L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2761-L2765) · [Before (L7344-L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7344-L7346)

```diff
-   flex-direction: row;
-   gap: 1rem;
-   justify-content: center
+   gap: .5rem;
+   max-height: 75vh;
+   max-width: 55rem;
+   min-width: 40rem;
+   text-align: left
```

#### 461. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7349-L7350` → after: `L2768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2768) · [Before (L7349-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7349-L7350)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantingTableLeft {
-   align-items: flex-start;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
```

#### 462. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7353-L7355` → after: `L2771-L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2771-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2771-L2772) · [Before (L7353-L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7353-L7355)

```diff
-   gap: 1rem;
-   justify-content: flex-start;
-   width: 10rem
+   gap: .5rem;
+   overflow-y: auto
```

#### 463. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7358-L7361` → after: `L2775-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2775-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2775-L2779) · [Before (L7358-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7358-L7361)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantingTableLeft .InvenItem {
-   --inven-item-dim: 4rem;
-   height: 8rem;
-   width: 8rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   font-weight: 700;
+   margin: 1rem 0 0
```

#### 464. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7364-L7365` → after: `L2782-L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2782-L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2782-L2783) · [Before (L7364-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7364-L7365)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantingTableLeft .PossibleEnchantments {
-   height: 3rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
+   display: none
```

#### 465. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7368-L7372` → after: `L2786-L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2786-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2786-L2792) · [Before (L7368-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7368-L7372)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantingTableLeft .PossibleEnchantments h2 {
-   color: #333;
-   font-size: 1rem;
-   font-weight: 600;
-   margin: 0 0 .5rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
+   --boxEdgeColour: #2e3a66;
+   border-width: 2px;
+   box-sizing: border-box;
+   overflow-y: auto;
+   padding: .5rem;
+   width: 100%
```

#### 466. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7375-L7376` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2795-L2796) · [Before (L7375-L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7375-L7376)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantingTableLeft .PossibleEnchantments .PossibleEnchantmentName {
-   color: #333;
+ .SchematicImageContainer {
+   align-items: center;
```

#### 467. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7378-L7380` → after: `L2798-L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2798-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2798-L2804) · [Before (L7378-L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7378-L7380)

```diff
-   font-size: 1rem;
-   margin: 0;
-   min-height: 1.5rem
+   font-size: 2rem;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   top: 0;
+   width: 100%;
+   z-index: 1
```

#### 468. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7383-L7384` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2807-L2808) · [Before (L7383-L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7383-L7384)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantingTableLeft .PossibleEnchantments .PossibleEnchantmentName .PossibleEnchantmentNameText {
-   display: inline
+ .SchematicImageContainer .LogoLoaderOuter {
+   border-color: #a4a4a4 #f6f6f6 #f6f6f6
```

#### 469. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7387-L7391` → after: `L2811-L2819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2811-L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2811-L2819) · [Before (L7387-L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7387-L7391)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantingTableLeft .PossibleEnchantments .PossibleEnchantmentIcon {
-   display: inline-block;
-   height: 1.5rem;
-   vertical-align: text-bottom;
-   width: 1.5rem
+ .SchematicImageContainer .SchematicImage {
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: cover;
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%
```

#### 470. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7394-L7399` → after: `L2822-L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2822-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2822-L2827) · [Before (L7394-L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7394-L7399)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantingTableLeft .PossibleEnchantments .PossibleEnchantmentDescription {
-   color: #333;
-   font-size: .75rem;
-   font-weight: 400;
-   opacity: .8;
-   padding-bottom: .75rem
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
```

#### 471. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7402-L7407` → after: `L2830-L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2830-L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2830-L2832) · [Before (L7402-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7402-L7407)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   position: relative;
-   width: 30rem
+ .SchematicImageContainer .SchematicImageError {
+   color: #d2d2d2;
+   opacity: .4
```

#### 472. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7410` → after: `L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2835) · [Before (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7410)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .AlreadyEnchantedWarning {
+ .ShopHyperOffer {
```

#### 473. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7412-L7415` → after: `L2837-L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2837-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2837-L2838) · [Before (L7412-L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7412-L7415)

```diff
-   background-color: #ffb914;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   bottom: -4rem;
+   background-image: linear-gradient(100deg, #312998, #463bd9 45%, #2e80ee);
+   border-width: 2px;
```

#### 474. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7417` → after: `L2840-L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2840-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2840-L2841) · [Before (L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7417)

```diff
-   color: #000;
+   color: #fff;
+   cursor: pointer;
```

#### 475. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7419-L7424` → after: `L2843-L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2843-L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2843-L2848) · [Before (L7419-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7419-L7424)

```diff
-   font-weight: 700;
-   height: 3rem;
-   justify-content: center;
-   padding: .5rem;
-   position: absolute;
-   width: 100%
+   font-size: 1rem;
+   gap: 1em;
+   grid-column: 1/-1;
+   min-height: 44px;
+   padding: .9em 1em;
+   transition: transform .1s
```

#### 476. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7427-L7429` → after: `L2851-L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2851-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2851-L2854) · [Before (L7427-L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7427-L7429)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .AlreadyEnchantedWarning p {
-   margin: 0;
-   padding: 0
+ @media(hover:hover) {
+   .ShopHyperOffer:hover {
+     transform: scale(1.01)
+   }
```

#### 477. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7432-L7438` → after: `L2857-L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2857-L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2857-L2858) · [Before (L7432-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7432-L7438)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton {
-   align-items: center;
-   box-sizing: border-box;
-   display: flex;
-   height: 7rem;
-   justify-content: center;
-   width: 100%
+ .ShopHyperOffer.pad-focused {
+   transform: scale(1.01)
```

#### 478. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7441-L7442` → after: `L2861-L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2861-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2861-L2864) · [Before (L7441-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7441-L7442)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton.DisabledNewButton .ButtonBody {
-   justify-content: center
+ @media(hover:none) {
+   .ShopHyperOffer:active {
+     transform: scale(1.01)
+   }
```

#### 479. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7445-L7448` → after: `L2867-L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2867-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2867-L2871) · [Before (L7445-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7445-L7448)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton.DisabledNewButton .ButtonBody .EnchantmentLevels {
-   padding: 0;
-   text-align: center;
-   width: 100%
+ .ShopHyperOffer .ShopHyperOfferLogo {
+   filter: brightness(0) invert(1);
+   flex-shrink: 0;
+   height: 2.6em;
+   width: 2.6em
```

#### 480. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7451-L7457` → after: `L2874-L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2874-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2874-L2879) · [Before (L7451-L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7451-L7457)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody {
-   align-items: flex-start;
-   display: flex;
-   flex-direction: column;
-   height: 100%;
-   justify-content: space-between;
-   width: 100%
+ .ShopHyperOffer .ShopHyperOfferTitle {
+   flex-grow: 1;
+   font-size: 1.4em;
+   font-weight: 800;
+   min-width: 0;
+   text-align: start
```

#### 481. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7460-L7464` → after: `L2882-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2882-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2882-L2889) · [Before (L7460-L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7460-L7464)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentLevels {
-   font-size: 1.75rem;
-   margin: 0;
-   padding: .5rem 0 0 1rem;
-   text-align: left
+ .ShopHyperOffer .ShopHyperOfferButton {
+   background-color: #f6f6f6;
+   color: #312998;
+   flex-shrink: 0;
+   font-size: 1.1em;
+   font-weight: 800;
+   padding: .5em 1em;
+   white-space: nowrap
```

#### 482. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7467-L7468` → after: `L2892-L2897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2892-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2892-L2897) · [Before (L7467-L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7467-L7468)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentLevels .EnchantmentLevelsCost {
-   color: #cfcfcf
+ .ShopHyperOffer.Compact {
+   border-width: 1px;
+   font-size: .85em;
+   gap: .4em;
+   min-height: 0;
+   padding: .2em .6em .2em .4em
```

#### 483. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7471-L7474` → after: `L2900-L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2900-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2900-L2902) · [Before (L7471-L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7471-L7474)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentPossibilities {
-   display: flex;
-   flex-direction: column;
-   width: 100%
+ .ShopHyperOffer.Compact .ShopHyperOfferLogo {
+   height: 1.3em;
+   width: 1.3em
```

#### 484. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7477-L7480` → after: `L2905-L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2905-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2905-L2909) · [Before (L7477-L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7477-L7480)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentPossibilities .EnchantmentPossibilitiesRow {
-   display: flex;
-   flex-direction: row;
-   width: 100%
+ .ShopHyperOffer.Compact .ShopHyperOfferTitle {
+   font-size: 1em;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 485. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7483-L7485` → after: `L2912-L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2912-L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2912-L2919) · [Before (L7483-L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7483-L7485)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentPossibilities .EnchantmentPossibilitiesRow:last-child .EnchantmentPossibilitiesTitle,
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentPossibilities .EnchantmentPossibilitiesRow:last-child .EnchantmentPossibilitiesValue {
-   padding-bottom: .15rem
+ .SmpSlot {
+   box-sizing: border-box;
+   display: grid;
+   flex: none;
+   height: 3.1em;
+   place-items: center;
+   position: relative;
+   width: 3.1em
```

#### 486. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7488-L7493` → after: `L2922-L2924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2922-L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2922-L2924) · [Before (L7488-L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7488-L7493)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentPossibilities .EnchantmentPossibilitiesRow .EnchantmentPossibilitiesTitle {
-   background-color: rgba(0, 0, 0, .1);
-   flex-grow: 0;
-   font-size: 1.1rem;
-   text-align: center;
-   width: 16.6666666667%
+ .SmpSlot>* {
+   height: 80%;
+   width: 80%
```

#### 487. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7496-L7501` → after: `L2927-L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2927-L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2927-L2929) · [Before (L7496-L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7496-L7501)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentPossibilities .EnchantmentPossibilitiesRow .EnchantmentPossibilitiesValue {
-   background-color: rgba(0, 0, 0, .05);
-   flex-grow: 0;
-   font-size: 1.1rem;
-   text-align: center;
-   width: 16.6666666667%
+ .SmpSlot.SmpSlot-big {
+   height: 4em;
+   width: 4em
```

#### 488. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7504-L7505` → after: `L2932-L2938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2932-L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2932-L2938) · [Before (L7504-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7504-L7505)

```diff
- .EnchantingTable .EnchantingTableBody .EnchantmentOptions .EnchantmentButton .ButtonBody .EnchantmentPossibilities .EnchantmentPossibilitiesRow .EnchantmentPossibilitiesValue:last-child {
-   border-right: none
+ .SmpGold {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: inline-flex;
+   font-variant-numeric: tabular-nums;
+   gap: .2em;
+   white-space: nowrap
```

#### 489. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7508-L7510` → after: `L2941-L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2941-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2941-L2948) · [Before (L7508-L7510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7508-L7510)

```diff
- .SalvagingTable,
- .SalvagingTable .SalvagingTableBody {
-   align-items: center;
+ .SmpCoin {
+   display: inline-block;
+   flex: none;
+   height: 1.1em;
+   width: 1.1em
+ }
+ 
+ .SmpList {
```

#### 490. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7513` → after: `L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2951) · [Before (L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7513)

```diff
-   gap: 1rem
+   gap: .35em
```

#### 491. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7516-L7517` → after: `L2954-L2963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2954-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2954-L2963) · [Before (L7516-L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7516-L7517)

```diff
- .SalvagingTable .SalvagingTableBody {
-   justify-content: center
+ .SmpRow {
+   content-visibility: auto;
+   contain-intrinsic-size: auto 4em;
+   align-items: center;
+   background: #394980;
+   border: 2px solid #101010;
+   display: flex;
+   gap: .8em;
+   min-width: 0;
+   padding: .45em .6em
```

#### 492. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7520-L7525` → after: `L2966-L2968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2966-L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2966-L2968) · [Before (L7520-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7520-L7525)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableLeft {
-   align-items: flex-start;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   justify-content: flex-start
+ .SmpListingRow {
+   display: grid;
+   grid-template-columns: 3.1em minmax(0, 1fr) 7em 7.5em
```

#### 493. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7528-L7531` → after: `L2971-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2971-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2971-L2975) · [Before (L7528-L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7528-L7531)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableLeft .InvenItem {
-   --inven-item-dim: 4rem;
-   height: 8rem;
-   width: 8rem
+ .SmpCardGrid {
+   grid-gap: .5em;
+   display: grid;
+   gap: .5em;
+   grid-template-columns: repeat(auto-fill, minmax(10.5em, 1fr))
```

#### 494. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7534` → after: `L2978-L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2978-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2978-L2984) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7534)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableRight {
+ .SmpListingCard {
+   content-visibility: auto;
+   contain-intrinsic-size: auto 13em;
+   align-items: center;
+   background: #394980;
+   border: 2px solid #101010;
+   box-sizing: border-box;
```

#### 495. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7537-L7539` → after: `L2987-L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2987-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2987-L2990) · [Before (L7537-L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7537-L7539)

```diff
-   gap: 1rem;
-   position: relative;
-   width: 20rem
+   gap: .35em;
+   height: 100%;
+   padding: .7em .6em .6em;
+   text-align: center
```

#### 496. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7542` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2993) · [Before (L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7542)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableRight .SalvageButton {
+ .SmpListingCard .SmpRowText {
```

#### 497. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7544-L7547` → after: `L2995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2995) · [Before (L7544-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7544-L7547)

```diff
-   box-sizing: border-box;
-   display: flex;
-   justify-content: center;
-   min-height: 6rem;
+   flex: 1 1;
```

#### 498. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7551-L7552` → after: `L2999-L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L2999-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L2999-L3007) · [Before (L7551-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7551-L7552)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableRight .SalvageButton .ButtonBody {
-   width: 100%
+ .SmpListingCard .SmpRowText b {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   display: -webkit-box;
+   white-space: normal
+ }
+ 
+ .SmpListingCard .SmpRowPrice {
+   justify-content: center
```

#### 499. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7555-L7559` → after: `L3010-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3010-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3010-L3011) · [Before (L7555-L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7555-L7559)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableRight .SalvageButton .ButtonBody .SalvageButtonText {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   justify-content: space-around;
+ .SmpListingCard .SmpBuyButton {
+   min-width: 0;
```

#### 500. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7563-L7568` → after: `L3015-L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3015-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3015-L3017) · [Before (L7563-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7563-L7568)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableRight .SalvageButton .ButtonBody .SalvageButtonText .SalvageText {
-   font-size: 2.5rem
- }
- 
- .SalvagingTable .SalvagingTableBody .SalvagingTableRight .SalvageButton .ButtonBody .SalvageButtonText .SalvageText.Error {
-   font-size: 1.5rem
+ .SmpListingCard.SmpSkeleton b,
+ .SmpListingCard.SmpSkeleton small {
+   margin-inline: auto
```

#### 501. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7571-L7573` → after: `L3020-L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3020-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3020-L3021) · [Before (L7571-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7571-L7573)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableRight .SalvageButton .ButtonBody .SalvageButtonText .SalvageIcons {
-   display: flex;
-   flex-direction: column
+ .SmpListingCard.SmpSkeleton .SmpSkeletonButton {
+   width: 100%
```

#### 502. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7576-L7578` → after: `L3024-L3025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3024-L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3024-L3025) · [Before (L7576-L7578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7576-L7578)

```diff
- .SalvagingTable .SalvagingTableBody .SalvagingTableRight .SalvageButton .ButtonBody .SalvageButtonText .SalvageIcons .SalvageIcon {
-   height: 4rem;
-   width: 4rem
+ .SmpCardGrid>.LazyLoadedItemWrapper {
+   min-height: 13em
```

#### 503. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7581` → after: `L3028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3028) · [Before (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7581)

```diff
- .Craftables {
+ .SmpViewBar {
```

#### 504. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7584-L7592` → after: `L3031-L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3031-L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3031-L3033) · [Before (L7584-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7584-L7592)

```diff
-   flex-direction: column;
-   gap: 1rem
- }
- 
- .Craftables .CraftablesBody {
-   grid-gap: 1rem 2rem;
-   display: grid;
-   gap: 1rem 2rem;
-   grid-template-columns: auto 14rem
+   flex-wrap: wrap;
+   gap: .6em;
+   justify-content: space-between
```

#### 505. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7595-L7599` → after: `L3036-L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3036-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3036-L3037) · [Before (L7595-L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7595-L7599)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .Craftables .CraftablesBody {
-     gap: 1rem;
-     grid-template-columns: 12.4rem 14rem
-   }
+ .SmpViewBar .SmpViewToggle {
+   margin-left: auto
```

#### 506. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7602-L7605` → after: `L3040-L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3040-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3040-L3041) · [Before (L7602-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7602-L7605)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .Craftables .CraftablesBody {
-     grid-auto-rows: auto 1fr
-   }
+ .SmpViewToggle.SmpChoice {
+   flex: none
```

#### 507. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7608-L7611` → after: `L3044-L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3044-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3044-L3046) · [Before (L7608-L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7608-L7611)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .Craftables .CraftablesBody {
-     grid-auto-rows: auto 1fr
-   }
+ .SmpViewToggle.SmpChoice .SegmentedToggleOption {
+   min-width: 0;
+   padding-inline: .75em
```

#### 508. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7614-L7620` → after: `L3049-L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3049-L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3049-L3059) · [Before (L7614-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7614-L7620)

```diff
- .Craftables .CraftablesBody .CraftingSearch {
-   background-color: var(--InventorySlotColour, #394980);
-   box-sizing: border-box;
-   font-size: 1.2rem;
-   grid-column: 1;
-   height: 2.25rem;
-   width: 100%
+ .SmpColumns {
+   grid-gap: .8em;
+   color: #f6f6f6;
+   display: grid;
+   font-size: .8em;
+   font-weight: 800;
+   gap: .8em;
+   grid-template-columns: 3.1em minmax(0, 1fr) 7em 7.5em;
+   letter-spacing: .08em;
+   padding: 0 calc(.6em + 2px);
+   text-transform: uppercase
```

#### 509. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7623-L7624` → after: `L3062-L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3062-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3062-L3064) · [Before (L7623-L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7623-L7624)

```diff
- .Craftables .CraftablesBody .CraftingSearch::placeholder {
-   color: #cfcfcf
+ .SmpColumns:lang(ar),
+ .SmpColumns:lang(hi) {
+   letter-spacing: normal
```

#### 510. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7627-L7629` → after: `L3067-L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3067-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3067-L3068) · [Before (L7627-L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7627-L7629)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide,
- .Craftables .CraftablesBody .CraftingNoMatches {
-   grid-column: 1
+ .SmpColumns span:nth-child(n+3) {
+   text-align: right
```

#### 511. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7632-L7634` → after: `L3071-L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3071-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3071-L3076) · [Before (L7632-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7632-L7634)

```diff
- .Craftables .CraftablesBody .CraftableInfo {
-   grid-column: 2;
-   grid-row: 2
+ .SmpRowText {
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   gap: .1em;
+   min-width: 0
```

#### 512. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7637-L7641` → after: `L3079-L3083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3079-L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3079-L3083) · [Before (L7637-L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7637-L7641)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .Craftables .CraftablesBody .CraftableInfo {
-     --recipe-beside-search: 3.25rem;
-     grid-row: 1/span 2
-   }
+ .SmpRowText b,
+ .SmpRowText small {
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 513. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7644-L7648` → after: `L3086-L3088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3086-L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3086-L3088) · [Before (L7644-L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7644-L7648)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .Craftables .CraftablesBody .CraftableInfo {
-     --recipe-beside-search: 3.25rem;
-     grid-row: 1/span 2
-   }
+ .SmpRowText small {
+   color: #d2d2d2;
+   font-size: .85em
```

#### 514. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7651-L7657` → after: `L3091-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3091-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3091-L3092) · [Before (L7651-L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7651-L7657)

```diff
- .Craftables .CraftablesBody .CraftingNoMatches {
-   font-size: 1.1rem;
-   height: calc((var(--inven-item-dim, 4rem) + .2rem)*6);
-   overflow-x: clip;
-   overflow-y: auto;
-   text-align: center;
-   width: 25rem
+ .SmpRowText small>div {
+   display: inline
```

#### 515. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7660-L7667` → after: `L3095-L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3095-L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3095-L3098) · [Before (L7660-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7660-L7667)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .Craftables .CraftablesBody .CraftingNoMatches {
-     contain: size;
-     height: auto;
-     margin-bottom: 0;
-     min-height: 12.6rem;
-     width: auto
-   }
+ .SmpRowText small.SmpListingFacts {
+   column-gap: .4em;
+   display: flex;
+   flex-wrap: wrap
```

#### 516. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7670-L7675` → after: `L3101-L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3101-L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3101-L3105) · [Before (L7670-L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7670-L7675)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide {
-   height: calc((var(--inven-item-dim, 4rem) + .2rem)*6);
-   margin-bottom: auto;
-   overflow-x: clip;
-   overflow-y: auto;
-   position: relative
+ .SmpRowText small.SmpListingFacts>span {
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 517. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7678-L7685` → after: `L3108-L3109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3108-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3108-L3109) · [Before (L7678-L7685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7678-L7685)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .Craftables .CraftablesBody .CraftablesLeftSide {
-     contain: size;
-     height: auto;
-     margin-bottom: 0;
-     min-height: 12.6rem;
-     width: auto
-   }
+ .SmpRowText small.SmpListingFacts>span+span:before {
+   content: "· "
```

#### 518. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7688-L7693` → after: `L3112-L3113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3112-L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3112-L3113) · [Before (L7688-L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7688-L7693)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems {
-   grid-gap: .2rem;
-   --inven-item-dim: 4rem;
-   display: grid;
-   gap: .2rem;
-   grid-template-columns: repeat(6, 1fr)
+ .SmpRowText small.SmpListingFacts div {
+   display: inline
```

#### 519. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7696-L7699` → after: `L3116-L3120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3116-L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3116-L3120) · [Before (L7696-L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7696-L7699)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems {
-     grid-template-columns: repeat(3, 1fr)
-   }
+ .SmpListingCard .SmpRowText small.SmpListingFacts {
+   align-items: center;
+   align-self: stretch;
+   flex-direction: column;
+   white-space: nowrap
```

#### 520. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7702-L7705` → after: `L3123-L3124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3123-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3123-L3124) · [Before (L7702-L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7702-L7705)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .LazyLoadedItemWrapper {
-   height: 4rem;
-   transform: scale(.9);
-   width: 4rem
+ .SmpListingCard .SmpRowText small.SmpListingFacts>span {
+   max-width: 100%
```

#### 521. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7708-L7709` → after: `L3127-L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3127-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3127-L3128) · [Before (L7708-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7708-L7709)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemNotEnoughIngredients {
-   --InventoryItemColor: var(--InventorySlotUnavailableColour, #793d3d)
+ .SmpListingCard .SmpRowText small.SmpListingFacts>span+span:before {
+   content: none
```

#### 522. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7712-L7725` → after: `L3131-L3135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3131-L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3131-L3135) · [Before (L7712-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7712-L7725)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemMarked .CraftableItemMarkBadge {
-   background: #f2c94c;
-   box-shadow: 0 0 0 .12rem rgba(0, 0, 0, .6);
-   color: #2b2b2b;
-   font-size: max(1.05rem, 10px);
-   font-weight: 900;
-   height: max(1.4rem, 13px);
-   left: .35rem;
-   line-height: max(1.4rem, 13px);
-   pointer-events: none;
-   position: absolute;
-   text-align: center;
-   top: .35rem;
-   width: max(1.4rem, 13px)
+ .SmpRowPrice {
+   align-items: baseline;
+   display: flex;
+   gap: .3em;
+   justify-content: flex-end
```

#### 523. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7728-L7729` → after: `L3138-L3140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3138-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3138-L3140) · [Before (L7728-L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7728-L7729)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemLocked {
-   --InventoryItemColor: rgba(60, 60, 66, .85)
+ .SmpRowPrice small {
+   color: #adadad;
+   font-size: .8em
```

#### 524. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7732-L7734` → after: `L3143-L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3143-L3144) · [Before (L7732-L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7732-L7734)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemLocked .ItemWrapper {
-   filter: grayscale(1);
-   opacity: .55
+ .SmpRowNote {
+   font-size: .9em
```

#### 525. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7737-L7751` → after: `L3147-L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3147-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3147-L3148) · [Before (L7737-L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7737-L7751)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemLocked .CraftableItemLockTag {
-   align-items: center;
-   background: rgba(0, 0, 0, .7);
-   bottom: .1rem;
-   color: #f2c94c;
-   display: flex;
-   font-size: max(.8rem, 9px);
-   font-weight: 700;
-   gap: .1rem;
-   line-height: 1.4;
-   padding: 0 .25rem;
-   pointer-events: none;
-   position: absolute;
-   right: .1rem;
-   white-space: nowrap
+ .SmpBuyButton {
+   min-width: 7.5em
```

#### 526. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7754-L7755` → after: `L3151-L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3151-L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3151-L3158) · [Before (L7754-L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7754-L7755)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemLocked.CraftableItemLockedFar {
-   --InventoryItemColor: rgba(46, 46, 52, .75)
+ .SmpProgress {
+   background: #171d33;
+   border: 1px solid #101010;
+   display: block;
+   height: .45em;
+   margin-top: .25em;
+   max-width: 14em;
+   overflow: hidden
```

#### 527. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7758-L7759` → after: `L3161-L3164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3161-L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3161-L3164) · [Before (L7758-L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7758-L7759)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemLocked.CraftableItemLockedFar .ItemWrapper {
-   opacity: .3
+ .SmpProgress i {
+   background: #1dd06d;
+   display: block;
+   height: 100%
```

#### 528. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7762-L7763` → after: `L3167-L3174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3167-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3167-L3174) · [Before (L7762-L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7762-L7763)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemLocked.CraftableItemLockedFar .CraftableItemLockTag {
-   color: #b9a463
+ .SmpSkeleton .SmpSkeletonButton,
+ .SmpSkeleton .SmpSlot,
+ .SmpSkeleton b,
+ .SmpSkeleton small {
+   background-color: rgba(23, 29, 51, .3);
+   border: 0;
+   overflow: hidden;
+   position: relative
```

#### 529. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7766-L7767` → after: `L3177-L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3177-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3177-L3184) · [Before (L7766-L7767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7766-L7767)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .SelectionReticle {
-   background: linear-gradient(#f5c542, #f5c542) 0 0/min(var(--pad-reticle-arm, 1rem), 40%) var(--pad-reticle-thickness, .25rem) no-repeat, linear-gradient(#f5c542, #f5c542) 0 0/var(--pad-reticle-thickness, .25rem) min(var(--pad-reticle-arm, 1rem), 40%) no-repeat, linear-gradient( … [truncated]
+ .SmpSkeleton .SmpSkeletonButton:after,
+ .SmpSkeleton .SmpSlot:after,
+ .SmpSkeleton b:after,
+ .SmpSkeleton small:after {
+   animation: loadingShimmer 1.8s ease-in-out infinite;
+   background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+   content: "";
+   height: 100%;
```

#### 530. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7770-L7782` → after: `L3188-L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3188-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3188-L3189) · [Before (L7770-L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7770-L7782)

```diff
-   top: 0
- }
- 
- @media(forced-colors:active) {
-   .Craftables .CraftablesBody .CraftablesLeftSide .SelectionReticle {
-     background: linear-gradient(Highlight, Highlight) 0 0/min(var(--pad-reticle-arm, 1rem), 40%) var(--pad-reticle-thickness, .25rem) no-repeat, linear-gradient(Highlight, Highlight) 0 0/var(--pad-reticle-thickness, .25rem) min(var(--pad-reticle-arm, 1rem), 40%) no-repeat, linear … [truncated]
-     color: CanvasText;
-     forced-color-adjust: none
-   }
- 
-   .Craftables .CraftablesBody .CraftablesLeftSide .SelectionReticle>* {
-     forced-color-adjust: auto
-   }
+   top: 0;
+   width: 300%
```

#### 531. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7785-L7788` → after: `L3192-L3200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3192-L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3192-L3200) · [Before (L7785-L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7785-L7788)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .SelectionReticle {
-   filter: drop-shadow(0 0 .08rem rgba(0, 0, 0, .7));
-   pointer-events: none;
-   transition: transform .12s ease-out, width .12s ease-out, height .12s ease-out, opacity .12s
+ .SmpSkeleton .SmpSkeletonButton[data-off-screen]:after,
+ .SmpSkeleton .SmpSlot[data-off-screen]:after,
+ .SmpSkeleton b[data-off-screen]:after,
+ .SmpSkeleton small[data-off-screen]:after,
+ html[data-app-covered] .WholeAppWrapper .SmpSkeleton .SmpSkeletonButton:after,
+ html[data-app-covered] .WholeAppWrapper .SmpSkeleton .SmpSlot:after,
+ html[data-app-covered] .WholeAppWrapper .SmpSkeleton b:after,
+ html[data-app-covered] .WholeAppWrapper .SmpSkeleton small:after {
+   animation-play-state: paused
```

#### 532. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7792-L7793` → after: `L3204-L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3204-L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3204-L3218) · [Before (L7792-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7792-L7793)

```diff
-   .Craftables .CraftablesBody .CraftablesLeftSide .SelectionReticle {
-     transition: none
+ 
+   .SmpSkeleton .SmpSkeletonButton,
+   .SmpSkeleton .SmpSlot,
+   .SmpSkeleton b,
+   .SmpSkeleton small {
+     background-image: linear-gradient(100deg, transparent 35%, hsla(0, 0%, 100%, .07) 50%, transparent 65%);
+     background-repeat: no-repeat;
+     background-size: 300% 100%
+   }
+ 
+   .SmpSkeleton .SmpSkeletonButton:after,
+   .SmpSkeleton .SmpSlot:after,
+   .SmpSkeleton b:after,
+   .SmpSkeleton small:after {
+     display: none
```

#### 533. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7797-L7800` → after: `L3222-L3225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3222-L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3222-L3225) · [Before (L7797-L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7797-L7800)

```diff
- .Craftables .CraftablesBody .CraftablesLeftSide .SelectionReticle.Secondary {
-   background: hsla(0, 0%, 100%, .12);
-   box-shadow: inset 0 0 0 .15rem hsla(0, 0%, 100%, .65);
-   filter: none
+ .SmpSkeleton b {
+   display: block;
+   height: 1em;
+   width: 55%
```

#### 534. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7803-L7809` → after: `L3228-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3228-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3228-L3231) · [Before (L7803-L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7803-L7809)

```diff
- .Craftables .CraftablesBody .CraftableInfo {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.25rem;
-   text-align: center;
-   width: 14rem
+ .SmpSkeleton small {
+   display: block;
+   height: .8em;
+   width: 35%
```

#### 535. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7812-L7817` → after: `L3234-L3236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3234-L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3234-L3236) · [Before (L7812-L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7812-L7817)

```diff
- .WithPanelButtons .Craftables .CraftablesBody .CraftableInfo {
-   box-sizing: border-box;
-   max-height: calc(max(var(--inven-landscape-room) - 10rem, (var(--inven-item-dim, 4rem) + .2rem)*6) + var(--recipe-beside-search, 0rem));
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding-bottom: .5rem
+ .SmpSkeleton .SmpSkeletonButton {
+   height: 2.4em;
+   width: 7.5em
```

#### 536. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7820-L7821` → after: `L3239-L3243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3239-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3239-L3243) · [Before (L7820-L7821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7820-L7821)

```diff
- .WithPanelButtons .Craftables .CraftablesBody .CraftableInfo>* {
-   flex-shrink: 0
+ .SmpChoice {
+   flex-shrink: 1;
+   flex-wrap: wrap;
+   max-width: 100%;
+   min-width: 0
```

#### 537. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7824-L7829` → after: `L3246-L3249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3246-L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3246-L3249) · [Before (L7824-L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7824-L7829)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .WithPanelButtons .Craftables .CraftablesBody .CraftableInfo {
-     max-height: none;
-     overflow: visible;
-     padding-bottom: 0
-   }
+ .SmpChoice .SegmentedToggleOption {
+   min-width: 2.6em;
+   padding-inline: .7em;
+   white-space: nowrap
```

#### 538. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7832-L7838` → after: `L3252-L3254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3252-L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3252-L3254) · [Before (L7832-L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7832-L7838)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .Craftables .CraftablesBody .CraftableInfo {
-     box-sizing: border-box;
-     max-height: calc(max(var(--inven-landscape-room) - 10rem, (var(--inven-item-dim, 4rem) + .2rem)*6) + var(--recipe-beside-search, 0rem));
-     overflow-x: hidden;
-     overflow-y: auto;
-     padding-bottom: .5rem
+ @media(pointer:coarse) {
+   .SmpChoice .SegmentedToggleOption {
+     min-height: 44px
```

#### 539. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7841-L7842` → after: `L3257-L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3257-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3257-L3258) · [Before (L7841-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7841-L7842)

```diff
-   .Craftables .CraftablesBody .CraftableInfo>* {
-     flex-shrink: 0
+   .SmpChoice .SegmentedToggleOption:before {
+     content: none
```

#### 540. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7846-L7847` → after: `L3262-L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3262-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3262-L3265) · [Before (L7846-L7847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7846-L7847)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CraftableHeader {
-   margin-bottom: 1rem
+ .SmpLoader {
+   display: inline-flex;
+   flex: none;
+   font-size: 1.1em
```

#### 541. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7850` → after: `L3268-L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3268-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3268-L3271) · [Before (L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7850)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CraftableIngredients {
+ .SmpStepper {
+   align-items: stretch;
+   background: #2e3a66;
+   border: 1px solid #101010;
```

#### 542. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7852-L7854` → after: `L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3273) · [Before (L7852-L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7852-L7854)

```diff
-   flex-wrap: wrap;
-   gap: .4rem;
-   justify-content: center
+   min-height: max(2.8em, 44px)
```

#### 543. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7857-L7858` → after: `L3276-L3284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3276-L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3276-L3284) · [Before (L7857-L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7857-L7858)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CraftableIngredients.Compact .CupTile .CupCount {
-   font-size: .75rem
+ .SmpStepButton {
+   background: #3c4b68;
+   border: 0;
+   cursor: pointer;
+   flex: none;
+   font-size: 1.3em;
+   line-height: 1;
+   touch-action: manipulation;
+   width: max(2.8em, 44px)
```

#### 544. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7861-L7867` → after: `L3287-L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3287-L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3287-L3290) · [Before (L7861-L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7861-L7867)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CraftableIngredients .CupTile {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .35);
-   border-radius: 0;
-   display: flex;
-   overflow: hidden;
-   position: relative
+ @media(hover:hover) {
+   .SmpStepButton:hover {
+     background: color-mix(in Oklab, #3c4b68 85%, #fff)
+   }
```

#### 545. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7870-L7875` → after: `L3293-L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3293-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3293-L3294) · [Before (L7870-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7870-L7875)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CraftableIngredients .CupTile .CupFill {
-   background-color: rgba(79, 210, 126, .45);
-   inset: 0;
-   position: absolute;
-   transform-origin: bottom;
-   transition: transform .2s ease-out
+ .SmpStepButton.pad-focused {
+   background: color-mix(in Oklab, #3c4b68 85%, #fff)
```

#### 546. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7878-L7882` → after: `L3297-L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3297-L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3297-L3300) · [Before (L7878-L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7878-L7882)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CraftableIngredients .CupTile .CupCount {
-   bottom: .05rem;
-   font-size: .9rem;
-   position: absolute;
-   right: .2rem
+ @media(hover:none) {
+   .SmpStepButton:active {
+     background: color-mix(in Oklab, #3c4b68 85%, #fff)
+   }
```

#### 547. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7885-L7887` → after: `L3303-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3303-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3303-L3305) · [Before (L7885-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7885-L7887)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CraftableIngredients .CupTile.Short {
-   outline: .15rem dashed rgba(224, 90, 90, .8);
-   outline-offset: -.15rem
+ .SmpStepButton:disabled {
+   color: #949494;
+   cursor: default
```

#### 548. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7890-L7891` → after: `L3308-L3316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3308-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3308-L3316) · [Before (L7890-L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7890-L7891)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CraftableIngredients .CupTile.Short .CupFill {
-   background-color: rgba(224, 90, 90, .4)
+ .SmpStepperInput.TextInput {
+   font-feature-settings: "tnum";
+   border: 0;
+   flex: 1 1;
+   font-size: 1.1em;
+   font-variant-numeric: tabular-nums;
+   min-width: 3.5em;
+   text-align: center;
+   width: 6em
```

#### 549. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7894-L7895` → after: `L3319-L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3319-L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3319-L3327) · [Before (L7894-L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7894-L7895)

```diff
- .Craftables .CraftablesBody .CraftableInfo .DoCraftButton {
-   margin-top: 1rem
+ .SmpIconButton {
+   background: #3c4b68;
+   border: 1px solid #101010;
+   cursor: pointer;
+   height: 2em;
+   line-height: 1;
+   padding: 0;
+   position: relative;
+   width: 2em
```

#### 550. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7898-L7899` → after: `L3330-L3333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3330-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3330-L3333) · [Before (L7898-L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7898-L7899)

```diff
- .Craftables .CraftablesBody .CraftableInfo .DoCraftButton .ButtonBody {
-   padding: .5rem 2rem
+ @media(hover:hover) {
+   .SmpIconButton:hover {
+     background: color-mix(in Oklab, #3c4b68 85%, #fff)
+   }
```

#### 551. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7902-L7906` → after: `L3336-L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3336-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3336-L3337) · [Before (L7902-L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7902-L7906)

```diff
- .Craftables .CraftablesBody .CraftableInfo .DoCraftButton .DoCraftItem {
-   align-items: center;
-   display: flex;
-   height: 4rem;
-   width: 4rem
+ .SmpIconButton.pad-focused {
+   background: color-mix(in Oklab, #3c4b68 85%, #fff)
```

#### 552. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7909-L7913` → after: `L3340-L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3340-L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3340-L3343) · [Before (L7909-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7909-L7913)

```diff
- .Craftables .CraftablesBody .CraftableInfo .DoCraftButton .CraftShortcutGlyph {
-   left: .3rem;
-   position: absolute;
-   top: 50%;
-   transform: translateY(-50%)
+ @media(hover:none) {
+   .SmpIconButton:active {
+     background: color-mix(in Oklab, #3c4b68 85%, #fff)
+   }
```

#### 553. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7916-L7917` → after: `L3346-L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3346-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3346-L3351) · [Before (L7916-L7917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7916-L7917)

```diff
- .Craftables .CraftablesBody .CraftableInfo .DoCraftAllButton {
-   margin-top: 1.5rem
+ @media(pointer:coarse) {
+   .SmpIconButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 554. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7920` → after: `L3354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3354) · [Before (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7920)

```diff
- .Craftables .CraftablesBody .CraftableInfo .DoCraftAllButton .ButtonBody {
+ .SmpStatus {
```

#### 555. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7923-L7927` → after: `L3361-L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3361-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3361-L3367) · [Before (L7923-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7923-L7927)

```diff
-   flex-direction: column;
-   font-size: 1.25rem;
-   gap: 0;
-   padding: .25rem;
-   width: 7.5rem
+   gap: 1em;
+   grid-area: status;
+   min-height: 2.5em;
+   padding: .4em 1.3em;
+   position: relative;
+   text-align: left;
+   transition: background-color .4s
```

#### 556. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7930-L7935` → after: `L3370-L3371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3370-L3371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3370-L3371) · [Before (L7930-L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7930-L7935)

```diff
- .Craftables .CraftablesBody .CraftableInfo .DoCraftAllButton .ButtonBody .CraftAllCount,
- .Craftables .CraftablesBody .CraftableInfo .DoCraftAllButton .ButtonBody .CraftAllLabel {
-   max-width: 100%;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .SmpStatus.SmpStatusHasHistory {
+   cursor: pointer
```

#### 557. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7938-L7939` → after: `L3374-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3374-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3374-L3376) · [Before (L7938-L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7938-L7939)

```diff
- .Craftables .CraftablesBody .CraftableInfo .DoCraftAllButton .ButtonBody .CraftAllCount {
-   font-size: 1rem
+ .SmpStatus small {
+   color: #adadad;
+   white-space: nowrap
```

#### 558. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7942-L7945` → after: `L3379-L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3379-L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3379-L3382) · [Before (L7942-L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7942-L7945)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CantCraftInfo {
-   color: #cd9c9c;
-   font-size: 1rem;
-   margin-top: 1rem
+ .SmpStatus.SmpStatusWaiting {
+   box-shadow: inset .3em 0 0 #ffb914;
+   color: #d2d2d2;
+   cursor: progress
```

#### 559. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7948-L7949` → after: `L3385-L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3385-L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3385-L3388) · [Before (L7948-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7948-L7949)

```diff
- .Craftables .CraftablesBody .CraftableInfo .CantCraftInfo.CraftableLockReason {
-   color: #f2c94c
+ .SmpStatus.SmpStatusFresh {
+   background: #1dd06d;
+   font-weight: 700;
+   transition: none
```

#### 560. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7952-L7960` → after: `L3391-L3393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3391-L3393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3391-L3393) · [Before (L7952-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7952-L7960)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .Craftables .CraftablesBody .CraftableInfo .CraftableHeader {
-     margin-bottom: .5rem
-   }
- 
-   .Craftables .CraftablesBody .CraftableInfo .CantCraftInfo,
-   .Craftables .CraftablesBody .CraftableInfo .DoCraftButton {
-     margin-top: .5rem
-   }
+ .SmpStatus.SmpStatusFresh small {
+   color: #fff
+ }
```

#### 561. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7962-L7965` → after: `L3395-L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3395-L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3395-L3402) · [Before (L7962-L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7962-L7965)

```diff
-   .Craftables .CraftablesBody .CraftableInfo .DoCraftButton .ButtonBody {
-     padding-bottom: .25rem;
-     padding-top: .25rem
-   }
+ .SmpStatusText {
+   align-items: center;
+   animation: SmpStatusIn .2s ease-out;
+   display: flex;
+   flex: 1 1;
+   gap: .5em;
+   min-width: 0
+ }
```

#### 562. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7967-L7969` → after: `L3404-L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3404-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3404-L3407) · [Before (L7967-L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7967-L7969)

```diff
-   .Craftables .CraftablesBody .CraftableInfo .DoCraftButton .DoCraftItem {
-     height: 3rem;
-     width: 3rem
+ @keyframes SmpStatusIn {
+   0% {
+     opacity: 0;
+     transform: translateY(.3em)
```

#### 563. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7972-L7974` → after: `L3411-L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3411-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3411-L3422) · [Before (L7972-L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7972-L7974)

```diff
-   .Craftables .CraftablesBody .CraftableInfo .DoCraftAllButton {
-     margin-top: .75rem
-   }
+ .SmpStatusHistory {
+   bottom: 3.2em;
+   display: flex;
+   flex-direction: column;
+   gap: .3em;
+   left: 1em;
+   max-height: 50%;
+   overflow-y: auto;
+   padding: .6em;
+   position: absolute;
+   right: 1em;
+   z-index: 3
```

#### 564. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7977-L7980` → after: `L3425-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3425-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3425-L3431) · [Before (L7977-L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7977-L7980)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .Craftables .CraftablesBody .CraftableInfo .CraftableHeader {
-     margin-bottom: .5rem
-   }
+ .SmpItemHeader {
+   align-items: center;
+   display: flex;
+   flex: 1 1;
+   gap: .8em;
+   min-width: 0
+ }
```

#### 565. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7982-L7985` → after: `L3433-L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3433-L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3433-L3435) · [Before (L7982-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7982-L7985)

```diff
-   .Craftables .CraftablesBody .CraftableInfo .CantCraftInfo,
-   .Craftables .CraftablesBody .CraftableInfo .DoCraftButton {
-     margin-top: .5rem
-   }
+ .SmpItemHeader .SmpViewToggle {
+   margin-left: auto
+ }
```

#### 566. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7987-L7990` → after: `L3437-L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3437-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3437-L3439) · [Before (L7987-L7990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7987-L7990)

```diff
-   .Craftables .CraftablesBody .CraftableInfo .DoCraftButton .ButtonBody {
-     padding-bottom: .25rem;
-     padding-top: .25rem
-   }
+ .SmpBackButton {
+   flex: none
+ }
```

#### 567. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7992-L7995` → after: `L3441-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3441-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3441-L3445) · [Before (L7992-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7992-L7995)

```diff
-   .Craftables .CraftablesBody .CraftableInfo .DoCraftButton .DoCraftItem {
-     height: 3rem;
-     width: 3rem
-   }
+ .SmpItemHeaderText {
+   display: flex;
+   flex-direction: column;
+   min-width: 0
+ }
```

#### 568. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L7997-L7999` → after: `L3447-L3448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3447-L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3447-L3448) · [Before (L7997-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L7997-L7999)

```diff
-   .Craftables .CraftablesBody .CraftableInfo .DoCraftAllButton {
-     margin-top: .75rem
-   }
+ .SmpItemHeaderText b {
+   font-size: 1.25em
```

#### 569. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8002-L8014` → after: `L3451-L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3451-L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3451-L3453) · [Before (L8002-L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8002-L8014)

```diff
- @media(max-height:420px), (max-width:650px) {
-   .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemLocked .CraftableItemLockTag {
-     bottom: 0;
-     box-sizing: border-box;
-     font-size: 10px;
-     justify-content: center;
-     left: 0;
-     letter-spacing: -.02em;
-     max-width: 100%;
-     overflow: hidden;
-     padding: 0 1px;
-     right: 0
-   }
+ .SmpItemHeaderText small {
+   color: #d2d2d2
+ }
```

#### 570. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8016-L8018` → after: `L3455-L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3455-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3455-L3464) · [Before (L8016-L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8016-L8018)

```diff
-   .Craftables .CraftablesBody .CraftablesLeftSide .CraftableItems .CraftableItemLocked .CraftableItemLockTag svg {
-     display: none
-   }
+ .SmpCatalogueSection h4 {
+   align-items: baseline;
+   color: #f6f6f6;
+   display: flex;
+   font-size: .8em;
+   font-weight: 800;
+   gap: 1em;
+   letter-spacing: .08em;
+   margin: .3em 0 .4em;
+   text-transform: uppercase
```

#### 571. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8021-L8022` → after: `L3467-L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3467-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3467-L3469) · [Before (L8021-L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8021-L8022)

```diff
- .CreativeItemSlotsWrapper {
-   display: flex
+ .SmpCatalogueSection h4:lang(ar),
+ .SmpCatalogueSection h4:lang(hi) {
+   letter-spacing: normal
```

#### 572. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8025-L8029` → after: `L3472-L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3472-L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3472-L3473) · [Before (L8025-L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8025-L8029)

```diff
- .CreativeItemSlotsWrapper .CreativeCategoryRail {
-   --tab-size: min(6rem, calc((var(--rail-height, 27.95rem) - (var(--tab-rows) - 1)*0.2rem)/var(--tab-rows)));
-   grid-gap: .2rem;
-   align-content: start;
-   contain: size;
+ .SmpCatalogueGrid {
+   grid-gap: .4em;
```

#### 573. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8031-L8035` → after: `L3475-L3476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3475-L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3475-L3476) · [Before (L8031-L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8031-L8035)

```diff
-   flex-shrink: 0;
-   gap: .2rem;
-   grid-auto-rows: var(--tab-size);
-   grid-template-columns: repeat(2, var(--tab-size));
-   width: calc(var(--tab-size)*2 + .2rem)
+   gap: .4em;
+   grid-template-columns: repeat(auto-fill, minmax(6.5em, 1fr))
```

#### 574. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8038` → after: `L3479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3479) · [Before (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8038)

```diff
- .CreativeItemSlotsWrapper .CreativeCategoryRail .CreativeCategoryTab {
+ .SmpCatalogueTile {
```

#### 575. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8040-L8041` → after: `L3481-L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3481-L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3481-L3482) · [Before (L8040-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8040-L8041)

```diff
-   background-color: var(--InventorySlotColour, #394980);
-   border-radius: 0;
+   background: rgba(57, 73, 128, .4);
+   border: 1px solid #101010;
```

#### 576. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8046-L8048` → after: `L3486-L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3486-L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3486-L3491) · [Before (L8046-L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8046-L8048)

```diff
-   font-size: calc(var(--tab-size)*.4);
-   justify-content: center;
-   padding: calc(var(--tab-size)*.18)
+   flex-direction: column;
+   gap: .25em;
+   height: 100%;
+   min-width: 0;
+   padding: .5em .25em;
+   width: 100%
```

#### 577. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8052-L8053` → after: `L3495-L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3495-L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3495-L3496) · [Before (L8052-L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8052-L8053)

```diff
-   .CreativeItemSlotsWrapper .CreativeCategoryRail .CreativeCategoryTab:hover {
-     background-color: color-mix(in Oklab, var(--InventorySlotColour, #394980) 90%, #fff)
+   .SmpCatalogueTile:hover {
+     background: rgba(57, 73, 128, .6)
```

#### 578. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8057-L8058` → after: `L3500-L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3500-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3500-L3501) · [Before (L8057-L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8057-L8058)

```diff
- .CreativeItemSlotsWrapper .CreativeCategoryRail .CreativeCategoryTab.pad-focused {
-   background-color: color-mix(in Oklab, var(--InventorySlotColour, #394980) 90%, #fff)
+ .SmpCatalogueTile.pad-focused {
+   background: rgba(57, 73, 128, .6)
```

#### 579. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8062-L8063` → after: `L3505-L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3505-L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3505-L3506) · [Before (L8062-L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8062-L8063)

```diff
-   .CreativeItemSlotsWrapper .CreativeCategoryRail .CreativeCategoryTab:active {
-     background-color: color-mix(in Oklab, var(--InventorySlotColour, #394980) 90%, #fff)
+   .SmpCatalogueTile:active {
+     background: rgba(57, 73, 128, .6)
```

#### 580. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8067-L8070` → after: `L3510-L3512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3510-L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3510-L3512) · [Before (L8067-L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8067-L8070)

```diff
- .CreativeItemSlotsWrapper .CreativeCategoryRail .CreativeCategoryTab.Selected {
-   background-color: var(--InventorySlotSelectedColour, #6578ba);
-   outline: 1px solid #fff;
-   outline-offset: -1px
+ .SmpCatalogueTile {
+   content-visibility: auto;
+   contain-intrinsic-size: auto 6.5em
```

#### 581. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8073-L8076` → after: `L3515-L3520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3515-L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3515-L3520) · [Before (L8073-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8073-L8076)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain {
-   align-items: center;
-   display: flex;
-   flex-direction: column
+ .SmpCatalogueTile span {
+   font-size: .8em;
+   max-width: 100%;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 582. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8079-L8085` → after: `L3523-L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3523-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3523-L3525) · [Before (L8079-L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8079-L8085)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow {
-   display: flex;
-   gap: .4rem;
-   justify-content: center;
-   margin-bottom: .5rem;
-   position: relative;
-   width: 100%
+ .SmpCatalogueGrid>.LazyLoadedItemWrapper {
+   min-height: 6.6em;
+   min-width: 0
```

#### 583. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8088-L8092` → after: `L3528-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3528-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3528-L3529) · [Before (L8088-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8088-L8092)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeItemSlotsSearch {
-   background-color: var(--InventorySlotColour, #394980);
-   font-size: 1.3rem;
-   height: 2.25rem;
-   width: 20rem
+ .SmpList>.LazyLoadedItemWrapper {
+   min-height: 4em
```

#### 584. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8095-L8096` → after: `L3532-L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3532-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3532-L3536) · [Before (L8095-L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8095-L8096)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeItemSlotsSearch::placeholder {
-   color: #cfcfcf
+ .SmpTradeForm {
+   display: flex;
+   flex-direction: column;
+   gap: .7em;
+   padding: .9em
```

#### 585. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8099` → after: `L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3539) · [Before (L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8099)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeCategoryIcon {
+ .SmpTradeFormHead {
```

#### 586. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8102-L8105` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3542) · [Before (L8102-L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8102-L8105)

```diff
-   flex-shrink: 0;
-   height: max(1.8rem, 22px);
-   justify-content: center;
-   width: max(1.8rem, 22px)
+   justify-content: space-between
```

#### 587. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8108-L8110` → after: `L3545-L3546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3545-L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3545-L3546) · [Before (L8108-L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8108-L8110)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeCategoryDropdown {
-   flex: 0 0 45%;
-   min-width: 0
+ .SmpTradeFormHead b {
+   font-size: 1.15em
```

#### 588. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8113-L8119` → after: `L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3549) · [Before (L8113-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8113-L8119)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeCategoryDropdown .CreativeCategoryDropdownButton {
-   align-items: center;
-   background-color: var(--InventorySlotColour, #394980);
-   border-radius: 0;
-   box-sizing: border-box;
-   color: #f2f2f2;
-   cursor: pointer;
+ .SmpPicker {
```

#### 589. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8121-L8124` → after: `L3551-L3554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3551-L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3551-L3554) · [Before (L8121-L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8121-L8124)

```diff
-   font-size: 1.3rem;
-   gap: .5rem;
-   height: 100%;
-   padding: 0 .8rem
+   gap: .3em;
+   overflow-x: auto;
+   overscroll-behavior: contain;
+   padding-bottom: .3em
```

#### 590. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8127-L8132` → after: `L3557-L3562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3557-L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3557-L3562) · [Before (L8127-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8127-L8132)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeCategoryDropdown .CreativeCategoryDropdownButton span {
-   flex: 1 1;
-   font-size: 1.15rem;
-   line-height: 1.1;
-   min-width: 0;
-   overflow-wrap: anywhere
+ .SmpPickerSlot {
+   background: rgba(57, 73, 128, .4);
+   border: 1px solid #101010;
+   cursor: pointer;
+   flex: none;
+   padding: .15em
```

#### 591. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8135-L8147` → after: `L3565-L3568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3565-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3565-L3568) · [Before (L8135-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8135-L8147)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeCategoryDropdown .CreativeCategoryDropdownMenu {
-   grid-gap: .2rem;
-   background-color: #22283b;
-   border-radius: 0;
-   display: grid;
-   gap: .2rem;
-   grid-template-columns: repeat(3, 1fr);
-   left: 0;
-   padding: .3rem;
-   position: absolute;
-   right: 0;
-   top: calc(100% + .2rem);
-   z-index: 1
+ @media(hover:hover) {
+   .SmpPickerSlot:hover {
+     background: rgba(57, 73, 128, .6)
+   }
```

#### 592. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8150-L8161` → after: `L3571-L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3571-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3571-L3578) · [Before (L8150-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8150-L8161)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeCategoryDropdown .CreativeCategoryDropdownMenu .CreativeCategoryDropdownOption {
-   align-items: center;
-   background-color: var(--InventorySlotColour, #394980);
-   border-radius: 0;
-   box-sizing: border-box;
-   color: #f2f2f2;
-   cursor: pointer;
-   display: flex;
-   font-size: 1.1rem;
-   gap: .5rem;
-   min-height: max(3rem, 44px);
-   padding: .3rem .5rem
+ .SmpPickerSlot.pad-focused {
+   background: rgba(57, 73, 128, .6)
+ }
+ 
+ @media(hover:none) {
+   .SmpPickerSlot:active {
+     background: rgba(57, 73, 128, .6)
+   }
```

#### 593. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8164-L8165` → after: `L3581-L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3581-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3581-L3582) · [Before (L8164-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8164-L8165)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeCategoryDropdown .CreativeCategoryDropdownMenu .CreativeCategoryDropdownOption.Selected {
-   background-color: var(--InventorySlotSelectedColour, #6578ba);
+ .SmpPickerSlot.SmpPickerSlotOn {
+   background: #2e80ee;
```

#### 594. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8170-L8171` → after: `L3587-L3590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3587-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3587-L3590) · [Before (L8170-L8171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8170-L8171)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable {
-   display: flex
+ .SmpItemSearch {
+   display: flex;
+   flex-direction: column;
+   gap: .5em
```

#### 595. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8174` → after: `L3593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3593) · [Before (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8174)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeScrollButtons {
+ .SmpPickedName {
```

#### 596. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8176` → after: `L3595-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3595-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3595-L3607) · [Before (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8176)

```diff
-   box-sizing: border-box;
+   display: flex;
+   font-size: 1.1em;
+   gap: .5em
+ }
+ 
+ .SmpFormGrid {
+   grid-gap: .9em;
+   display: grid;
+   gap: .9em;
+   grid-template-columns: 1fr 1fr
+ }
+ 
+ .SmpField {
```

#### 597. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8179-L8181` → after: `L3610-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3610-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3610-L3645) · [Before (L8179-L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8179-L8181)

```diff
-   height: 100%;
-   justify-content: space-between;
-   padding: .2rem .2rem 0 0
+   gap: .4em;
+   min-width: 0
+ }
+ 
+ .SmpField .SmpChoice {
+   align-self: flex-start
+ }
+ 
+ .SmpField>span {
+   align-items: baseline;
+   color: #d2d2d2;
+   display: flex;
+   font-size: .9em;
+   gap: .6em
+ }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 598. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8184` → after: `L3648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3648) · [Before (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8184)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeScrollButtons .CreativeScrollButton {
+ .SmpInventorySlot {
```

#### 599. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8186-L8187` → after: `L3650-L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3650-L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3650-L3651) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8186-L8187)

```diff
-   background-color: #22283b;
-   border-radius: 0;
+   background: rgba(57, 73, 128, .4);
+   border: 1px solid #101010;
```

#### 600. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8190-L8193` → after: `L3654-L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3654-L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3654-L3657) · [Before (L8190-L8193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8190-L8193)

```diff
-   height: 4rem;
-   justify-content: center;
-   transition: background-color .2s;
-   width: max(2rem, 25px)
+   flex-direction: column;
+   font-size: .85em;
+   gap: .15em;
+   padding: .3em 0 .35em
```

#### 601. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8197-L8198` → after: `L3661-L3662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3661-L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3661-L3662) · [Before (L8197-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8197-L8198)

```diff
-   .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeScrollButtons .CreativeScrollButton:hover {
-     background-color: #3c4b68
+   .SmpInventorySlot:hover {
+     background: rgba(57, 73, 128, .6)
```

#### 602. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8202-L8203` → after: `L3666-L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3666-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3666-L3667) · [Before (L8202-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8202-L8203)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeScrollButtons .CreativeScrollButton.pad-focused {
-   background-color: #3c4b68
+ .SmpInventorySlot.pad-focused {
+   background: rgba(57, 73, 128, .6)
```

#### 603. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8207-L8208` → after: `L3671-L3672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3671-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3671-L3672) · [Before (L8207-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8207-L8208)

```diff
-   .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeScrollButtons .CreativeScrollButton:active {
-     background-color: #3c4b68
+   .SmpInventorySlot:active {
+     background: rgba(57, 73, 128, .6)
```

#### 604. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8212-L8213` → after: `L3676-L3679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3676-L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3676-L3679) · [Before (L8212-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8212-L8213)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeScrollButtons .CreativeScrollButton.Down .svg-inline--fa {
-   rotate: 180deg
+ .SmpInventorySlot.SmpInventorySlotOn {
+   background: #2e80ee;
+   outline: 1px solid #fff;
+   outline-offset: -1px
```

#### 605. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8216-L8222` → after: `L3682-L3684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3682-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3682-L3684) · [Before (L8216-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8216-L8222)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeItemSlots {
-   --InventoryItemColor: var(--InventorySlotColour, #394980);
-   --inven-item-dim: 4rem;
-   height: 25.2rem;
-   overflow-x: clip;
-   overflow-y: auto;
-   width: 26.8rem
+ .SmpInventorySlot .SmpSlot {
+   height: 3.7em;
+   width: 3.7em
```

#### 606. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8225-L8226` → after: `L3687-L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3687-L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3687-L3694) · [Before (L8225-L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8225-L8226)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeItemSlots.CreativeItemSlotsStale .CreativeItemSlotsInner {
-   opacity: .4
+ .SmpSellBar {
+   align-items: center;
+   bottom: -1.5em;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .7em;
+   padding: .7em;
+   position: sticky
```

#### 607. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8229-L8233` → after: `L3697-L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3697-L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3697-L3698) · [Before (L8229-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8229-L8233)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeItemSlots .CreativeItemSlotsEmpty {
-   color: #fff;
-   grid-column: 1/-1;
-   padding: 1rem 0;
-   text-align: center
+ .SmpSellBar.SmpSellBarIdle {
+   justify-content: center
```

#### 608. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8236-L8242` → after: `L3701-L3703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3701-L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3701-L3703) · [Before (L8236-L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8236-L8242)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeItemSlots .CreativeItemSlotsInner {
-   grid-gap: .2rem 0;
-   display: grid;
-   gap: .2rem 0;
-   grid-template-columns: repeat(6, 1fr);
-   padding-right: .5rem;
-   touch-action: none
+ .SmpShopHost {
+   container: smpshop/inline-size;
+   font-size: max(1.2rem, 11px)
```

#### 609. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8245-L8248` → after: `L3706-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3706-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3706-L3710) · [Before (L8245-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8245-L8248)

```diff
- .CreativeItemSlotsWrapper .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeItemSlots .CreativeItemSlotsInner .LazyLoadedItemWrapper {
-   height: 4rem;
-   transform: scale(.9);
-   width: 4rem
+ .SmpShop,
+ .SmpShopHost {
+   height: 100%;
+   position: relative;
+   width: 100%
```

#### 610. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8251-L8253` → after: `L3713-L3717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3713-L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3713-L3717) · [Before (L8251-L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8251-L8253)

```diff
- .CreativeItemSlotsWrapper.WithRail {
-   flex: 1 1;
-   gap: .6rem
+ .SmpShop {
+   color: #fff;
+   display: grid;
+   grid-template: "head" auto "body" 1fr "status" auto/1fr;
+   min-height: 0
```

#### 611. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8256-L8258` → after: `L3720-L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3720-L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3720-L3723) · [Before (L8256-L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8256-L8258)

```diff
- .CreativeItemSlotsWrapper.WithRail .CreativeItemSlotsMain .CreateItemSlotsScrollable {
-   flex: 1 1;
-   min-height: 25.2rem
+ .SmpShop button {
+   color: inherit;
+   font: inherit;
+   letter-spacing: inherit
```

#### 612. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8261-L8263` → after: `L3726-L3727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3726-L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3726-L3727) · [Before (L8261-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8261-L8263)

```diff
- .CreativeItemSlotsWrapper.WithRail .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeItemSlots {
-   contain: size;
-   height: auto
+ .SmpShop b {
+   font-weight: 700
```

#### 613. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8266-L8272` → after: `L3730-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3730-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3730-L3741) · [Before (L8266-L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8266-L8272)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   .CreativeItemSlotsWrapper.WithDropdown,
-   .CreativeItemSlotsWrapper.WithDropdown .CreativeItemSlotsMain,
-   .CreativeItemSlotsWrapper.WithDropdown .CreativeItemSlotsMain .CreateItemSlotsScrollable {
-     min-height: 0
-   }
+ .SmpHeader {
+   background: rgba(46, 58, 102, .9);
+   border-bottom: 1px solid #101010;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   grid-area: head;
+   justify-content: center;
+   min-height: calc(4rem + max(1rem, 14px) + var(--notchTop));
+   min-width: 0;
+   padding: calc(.8em + var(--notchTop)) max(7rem + 1em, max(1.3em, (100% - 48em)/2 + 1.3em)) .8em max(1.3em, (100% - 48em)/2 + 1.3em)
+ }
```

#### 614. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8274-L8276` → after: `L3743-L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3743-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3743-L3745) · [Before (L8274-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8274-L8276)

```diff
-   .CreativeItemSlotsWrapper.WithDropdown .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeItemSlots {
-     height: auto;
-     max-height: 25.2rem
+ @media(max-width:600px) {
+   .SmpHeader {
+     min-height: calc(max(4rem, 48px) + max(1rem, 14px) + var(--notchTop))
```

#### 615. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8280-L8283` → after: `L3749-L3751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3749-L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3749-L3751) · [Before (L8280-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8280-L8283)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .CreativeItemSlotsWrapper.WithDropdown .CreativeItemSlotsMain .CreateItemSlotsScrollable .CreativeItemSlots {
-     max-height: max(8.4rem, var(--inven-landscape-room) - 2rem - 2*1px - max(2.75rem, 40px) - .5rem)
-   }
+ .SmpHeaderTitle {
+   min-width: 0
+ }
```

#### 616. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8285-L8289` → after: `L3753-L3760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3753-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3753-L3760) · [Before (L8285-L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8285-L8289)

```diff
-   .CreativeItemSlotsWrapper.WithDropdown .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeCategoryDropdown .CreativeCategoryDropdownMenu {
-     box-sizing: border-box;
-     max-height: calc(min(25.2rem, max(8.4rem, var(--inven-landscape-room) - 2rem - 2 * 1px - max(2.75rem, 40px) - .5rem)) + .5rem - .2rem + 1rem);
-     overflow-y: auto
-   }
+ .SmpHeaderTitle h2 {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   font-size: 1.5em;
+   gap: .4em;
+   margin: 0;
+   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
```

#### 617. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8292-L8295` → after: `L3763-L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3763-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3763-L3765) · [Before (L8292-L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8292-L8295)

```diff
- .CreativeItemSlotsWrapper.WithDropdown .CreativeItemSlotsMain .CreativeItemSlotsSearchRow {
-   height: max(2.75rem, 40px);
-   min-width: 100%;
-   width: 0
+ .SmpHeaderTitle h2 .svg-inline--fa,
+ .SmpHeaderTitle h2.svg-inline--fa {
+   paint-order: stroke fill
```

#### 618. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8298-L8302` → after: `L3768-L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3768-L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3768-L3773) · [Before (L8298-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8298-L8302)

```diff
- .CreativeItemSlotsWrapper.WithDropdown .CreativeItemSlotsMain .CreativeItemSlotsSearchRow .CreativeItemSlotsSearch {
-   flex: 1 1;
-   height: 100%;
-   min-width: 0;
-   width: auto
+ .SmpHeaderTitle h2 .svg-inline--fa path:only-of-type,
+ .SmpHeaderTitle h2.svg-inline--fa path:only-of-type {
+   stroke: #2e3a66;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 619. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8305-L8306` → after: `L3776-L3782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3776-L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3776-L3782) · [Before (L8305-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8305-L8306)

```diff
- .Inventory .InvenBody .InvenLeftSide .DoubleChestSlots .GridItemSlots {
-   grid-template-columns: repeat(12, 1fr)
+ .SmpHeaderTitle p {
+   color: #d2d2d2;
+   font-size: .9em;
+   margin: .15em 0 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 620. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8309-L8312` → after: `L3785-L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3785-L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3785-L3786) · [Before (L8309-L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8309-L8312)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .Inventory .InvenBody .InvenLeftSide .DoubleChestSlots .GridItemSlots {
-     --inven-item-dim: min(var(--inven-portrait-item-dim), (100vw - 5rem)/12 - 0.6rem)
-   }
+ .SmpStatus {
+   padding-inline: max(1.3em, (100% - 48em)/2 + 1.3em)
```

#### 621. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8315-L8317` → after: `L3789-L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3789-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3789-L3791) · [Before (L8315-L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8315-L8317)

```diff
- .InventoryCharacter {
-   pointer-events: none;
-   position: absolute
+ .SmpStatusHistory {
+   left: max(1em, (100% - 48em)/2);
+   right: max(1em, (100% - 48em)/2)
```

#### 622. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8320-L8321` → after: `L3794-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3794-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3794-L3802) · [Before (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8320-L8321)

```diff
- .InventoryCharacter.InventoryCharacterHidden {
-   visibility: hidden
+ .SmpBody {
+   contain: layout style paint;
+   grid-area: body;
+   isolation: isolate;
+   min-height: 0;
+   min-width: 0;
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   touch-action: pan-y
```

#### 623. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8324-L8328` → after: `L3805-L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3805-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3805-L3808) · [Before (L8324-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8324-L8328)

```diff
- .CantCtrlCrouchIfNotFullscreenComp {
-   background-color: #22283b;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .SmpScreen {
+   border: 0;
+   box-sizing: border-box;
+   color: #fff;
```

#### 624. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8331` → after: `L3811-L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3811-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3811-L3817) · [Before (L8331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8331)

```diff
-   padding: 1rem
+   font-size: 1em;
+   gap: .7em;
+   margin-inline: auto;
+   max-width: 48em;
+   padding: 1em 1.3em 1.5em;
+   white-space: normal;
+   width: 100%
```

#### 625. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8334-L8337` → after: `L3820-L3823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3820-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3820-L3823) · [Before (L8334-L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8334-L8337)

```diff
- .CantCtrlCrouchIfNotFullscreenComp .CantCtrlCrouchHeader {
-   font-size: 2rem;
-   margin: auto;
-   padding-bottom: 1rem
+ .SmpTopBar {
+   align-items: stretch;
+   display: flex;
+   gap: .6em
```

#### 626. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8340-L8343` → after: `L3826-L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3826-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3826-L3827) · [Before (L8340-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8340-L8343)

```diff
- .CantCtrlCrouchIfNotFullscreenComp .CantCtrlCrouchInstructions {
-   font-size: 1.75rem;
-   margin: auto;
-   padding-bottom: 1rem
+ .SmpTopBar .NewButton {
+   flex: none
```

#### 627. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8346-L8349` → after: `L3830-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3830-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3830-L3832) · [Before (L8346-L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8346-L8349)

```diff
- .CantCtrlCrouchIfNotFullscreenComp .CantCtrlCrouchSubtext {
-   font-size: 1.25rem;
-   margin: auto;
-   padding-bottom: 1.25rem
+ .SmpSearch {
+   flex: 1 1;
+   min-width: 0
```

#### 628. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8352-L8356` → after: `L3835-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3835-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3835-L3841) · [Before (L8352-L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8352-L8356)

```diff
- .CantCtrlCrouchIfNotFullscreenComp .CantCtrlCrouchButtonsContainer {
-   display: flex;
-   flex-wrap: wrap;
-   gap: 1rem;
-   justify-content: center
+ .SmpSearchInput.TextInput {
+   box-sizing: border-box;
+   font-size: 1.05em;
+   height: 100%;
+   min-height: 2.6em;
+   padding: .4em .8em;
+   width: 100%
```

#### 629. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8359-L8361` → after: `L3844-L3850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3844-L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3844-L3850) · [Before (L8359-L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8359-L8361)

```diff
- .CantCtrlCrouchIfNotFullscreenComp .CantCtrlCrouchButton {
-   font-size: 2rem;
-   margin: 1.25rem
+ .SmpSectionTitle {
+   color: #f6f6f6;
+   font-size: .8em;
+   font-weight: 800;
+   letter-spacing: .08em;
+   margin: .5em 0 0;
+   text-transform: uppercase
```

#### 630. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8364-L8370` → after: `L3853-L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3853-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3853-L3855) · [Before (L8364-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8364-L8370)

```diff
- .CustomLobbyBlockEditor {
-   background-color: #22283b;
-   border-radius: 0;
-   height: 50rem;
-   overflow-y: scroll;
-   padding: 1rem;
-   width: 65rem
+ .SmpSectionTitle:lang(ar),
+ .SmpSectionTitle:lang(hi) {
+   letter-spacing: normal
```

#### 631. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8373` → after: `L3858-L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3858-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3858-L3860) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8373)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer {
+ .SmpListingsTitle {
+   align-items: center;
+   column-gap: .8em;
```

#### 632. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8375-L8376` → after: `L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3862) · [Before (L8375-L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8375-L8376)

```diff
-   flex-direction: column;
-   gap: 2rem
+   flex-wrap: wrap
```

#### 633. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8379-L8381` → after: `L3865-L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3865-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3865-L3874) · [Before (L8379-L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8379-L8381)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockGameTitle {
-   font-size: 2rem;
-   margin: 0 0 .5rem
+ .SmpLink.SmpHyperLimit {
+   align-items: center;
+   background-color: rgba(46, 128, 238, .25);
+   border: 1px solid rgba(88, 153, 241, .6);
+   display: inline-flex;
+   font: inherit;
+   font-size: max(1em, 13px);
+   gap: .3em;
+   padding: .3em .7em;
+   position: relative
```

#### 634. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8384-L8390` → after: `L3877-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3877-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3877-L3882) · [Before (L8384-L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8384-L8390)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer {
-   border: 2px solid #303a59;
-   border-radius: 0;
-   display: flex;
-   flex-direction: column;
-   gap: 1.5rem;
-   padding: .5rem
+ @media(pointer:coarse) {
+   .SmpLink.SmpHyperLimit:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 635. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8393-L8396` → after: `L3885-L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3885-L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3885-L3886) · [Before (L8393-L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8393-L8396)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustomLobbyBlockCategoryTitle {
-   color: #cfcfcf;
-   font-size: 1.2rem;
-   margin: 0 0 .5rem
+ .SmpLink.SmpHyperLimit .HyperRankLogo {
+   height: 1.2em
```

#### 636. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8399-L8404` → after: `L3889-L3890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3889-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3889-L3890) · [Before (L8399-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8399-L8404)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustonLobbyBlockContainer {
-   background-color: #303a59;
-   border-radius: 0;
-   display: flex;
-   flex-wrap: wrap;
-   justify-content: flex-start
+ .SmpMuted {
+   color: #adadad
```

#### 637. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8406-L8413` → after: `L3892-L3896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3892-L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3892-L3896) · [Before (L8406-L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8406-L8413)

```diff
- 
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustonLobbyBlockContainer .CustomLobbyBlockButton {
-   aspect-ratio: 1/1;
-   background-color: #394980;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
+ 
+ .SmpLink {
+   background: none;
+   border: 0;
+   color: #82b3f5;
```

#### 638. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8415-L8417` → after: `L3898-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3898-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3898-L3900) · [Before (L8415-L8417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8415-L8417)

```diff
-   margin: .5rem;
-   transition: background-color .1s;
-   width: calc(12.5% - 1rem)
+   letter-spacing: 0;
+   padding: 0;
+   text-transform: none
```

#### 639. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8421-L8422` → after: `L3904-L3905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3904-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3904-L3905) · [Before (L8421-L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8421-L8422)

```diff
-   .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustonLobbyBlockContainer .CustomLobbyBlockButton:hover {
-     background-color: #495da3
+   .SmpLink:hover {
+     color: #f6f6f6
```

#### 640. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8426-L8427` → after: `L3909-L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3909-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3909-L3910) · [Before (L8426-L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8426-L8427)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustonLobbyBlockContainer .CustomLobbyBlockButton.pad-focused {
-   background-color: #495da3
+ .SmpLink.pad-focused {
+   color: #f6f6f6
```

#### 641. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8431-L8432` → after: `L3914-L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3914-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3914-L3915) · [Before (L8431-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8431-L8432)

```diff
-   .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustonLobbyBlockContainer .CustomLobbyBlockButton:active {
-     background-color: #495da3
+   .SmpLink:active {
+     color: #f6f6f6
```

#### 642. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8436-L8437` → after: `L3919-L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3919-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3919-L3925) · [Before (L8436-L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8436-L8437)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustomLobbyBlockNameTooltip {
-   font-size: 1.2rem;
+ .SmpEmpty {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   flex-direction: column;
+   gap: .2em;
+   padding: 1.6em 1em;
```

#### 643. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8441-L8444` → after: `L3929-L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3929-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3929-L3930) · [Before (L8441-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8441-L8444)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustomLobbyBlockNameTooltip .CustomLobbyBlockDescription {
-   color: #cfcfcf;
-   font-size: 1rem;
-   white-space: pre-line
+ .SmpEmpty b {
+   color: #fff
```

#### 644. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8447-L8449` → after: `L3933-L3936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3933-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3933-L3936) · [Before (L8447-L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8447-L8449)

```diff
- .CustomLobbyBlockEditor .CustomLobbyBlockGameContainer .CustomLobbyBlockGame .CustomLobbyBlockCategoryContainer .CustomLobbyBlockCategory .CustomLobbyBlockTooltip {
-   padding-left: .5rem
- }
+ @container smpshop (max-width: 36em) {
+   .SmpHeader {
+     padding: calc(.6em + var(--notchTop)) calc(7rem + .5em) .6em .9em
+   }
```

#### 645. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8451-L8453` → after: `L3938-L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3938-L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3938-L3940) · [Before (L8451-L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8451-L8453)

```diff
- .PetUIOuter.GameBackgroundScreen {
-   z-index: 12
- }
+   .SmpHeaderTitle h2 {
+     font-size: 1.2em
+   }
```

#### 646. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8455-L8462` → after: `L3942-L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3942-L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3942-L3944) · [Before (L8455-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8455-L8462)

```diff
- .PetUI {
-   background-color: #303a59;
-   display: flex;
-   flex-direction: column;
-   height: 32.25rem;
-   padding: .5rem;
-   width: 65rem
- }
+   .SmpHeaderTitle p {
+     display: none
+   }
```

#### 647. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8464-L8470` → after: `L3946-L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3946-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3946-L3948) · [Before (L8464-L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8464-L8470)

```diff
- .PetUI .PetUITitle {
-   color: #f2f2f2;
-   font-size: 2rem;
-   font-weight: 700;
-   margin-bottom: 1rem;
-   text-align: center
- }
+   .SmpScreen {
+     padding: .7em .7em 1.2em
+   }
```

#### 648. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8472-L8479` → after: `L3950-L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3950-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3950-L3953) · [Before (L8472-L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8472-L8479)

```diff
- .PetUI .PetUIContainer {
-   align-items: stretch;
-   display: flex;
-   flex-direction: row;
-   flex-grow: 1;
-   justify-content: space-between;
-   width: 100%
- }
+   .SmpListingRow {
+     grid-template: "slot text text" auto "slot price buy" auto/3.1em minmax(0, 1fr) auto;
+     row-gap: .3em
+   }
```

#### 649. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8481-L8486` → after: `L3955-L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3955-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3955-L3957) · [Before (L8481-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8481-L8486)

```diff
- .PetUI .PetUIContainer .PetUILeftSideContainer {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   width: 50%
- }
+   .SmpListingRow .SmpSlot {
+     grid-area: slot
+   }
```

#### 650. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8488-L8491` → after: `L3959-L3961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3959-L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3959-L3961) · [Before (L8488-L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8488-L8491)

```diff
- .PetUI .PetUIContainer .PetUILeftSideContainer .PetUICanvasContainer {
-   flex-grow: 1;
-   width: 100%
- }
+   .SmpListingRow .SmpRowText {
+     grid-area: text
+   }
```

#### 651. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8493-L8497` → after: `L3963-L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3963-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3963-L3966) · [Before (L8493-L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8493-L8497)

```diff
- .PetUI .PetUIContainer .PetUILeftSideContainer .PetUICanvasContainer .MobPreviewCanvas {
-   height: 100%;
-   outline: none;
-   width: 100%
- }
+   .SmpListingRow .SmpRowPrice {
+     grid-area: price;
+     justify-content: flex-start
+   }
```

#### 652. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8499-L8508` → after: `L3968-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3968-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3968-L3971) · [Before (L8499-L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8499-L8508)

```diff
- .PetUI .PetUIContainer .PetUIInformation {
-   grid-gap: .5rem;
-   box-sizing: border-box;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
-   grid-template-rows: 10rem 5.5rem 9.75rem 5.5rem;
-   height: 100%;
-   width: 50%
- }
+   .SmpListingRow .SmpBuyButton {
+     grid-area: buy;
+     min-width: 0
+   }
```

#### 653. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8510-L8519` → after: `L3973-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3973-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3973-L3977) · [Before (L8510-L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8510-L8519)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFriendshipPoints {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .4);
-   display: flex;
-   flex-direction: column;
-   grid-column: 1/span 3;
-   grid-row: 1/1;
-   height: 10rem;
-   justify-content: space-around
- }
+   .SmpRowText b,
+   .SmpRowText small {
+     overflow-wrap: anywhere;
+     white-space: normal
+   }
```

#### 654. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8521-L8526` → after: `L3979-L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3979-L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3979-L3981) · [Before (L8521-L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8521-L8526)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFriendshipPoints .PetUIFriendshipPointsTitle {
-   color: #f2f2f2;
-   font-size: 1rem;
-   font-weight: 700;
-   text-align: center
- }
+   .SmpColumns {
+     display: none
+   }
```

#### 655. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8528-L8534` → after: `L3983-L3985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3983-L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3983-L3985) · [Before (L8528-L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8528-L8534)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFriendshipPoints .PetUIFriendshipHearts {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   justify-content: center;
-   width: 100%
- }
+   .SmpItemHeader {
+     gap: .5em
+   }
```

#### 656. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8536-L8539` → after: `L3987-L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3987-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3987-L3990) · [Before (L8536-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8536-L8539)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFriendshipPoints .PetUIFriendshipHearts .PetUIFriendshipHeart {
-   height: 3.5rem;
-   width: 3.5rem
- }
+   .SmpItemHeader .SmpSlot-big {
+     height: 3.1em;
+     width: 3.1em
+   }
```

#### 657. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8541-L8550` → after: `L3992-L3994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3992-L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3992-L3994) · [Before (L8541-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8541-L8550)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFriendshipPoints .PetUIFriendshipBar {
-   background-color: #22283b;
-   display: inline-block;
-   height: 1.5rem;
-   margin-bottom: .75rem;
-   margin-top: .75rem;
-   opacity: .8;
-   position: relative;
-   width: 80%
- }
+   .SmpItemHeaderText b {
+     font-size: 1.1em
+   }
```

#### 658. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8552-L8559` → after: `L3996-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR3996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L3996-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L3996-L3998) · [Before (L8552-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8552-L8559)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFriendshipPoints .PetUIFriendshipBar .PetUIFriendshipBarBackground {
-   background-color: #310c00;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   height: 1.5rem;
-   overflow: hidden;
-   width: 100%
- }
+   .SmpRowText small.SmpListingFacts {
+     flex-direction: column
+   }
```

#### 659. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8561-L8567` → after: `L4000-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4000-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4000-L4002) · [Before (L8561-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8561-L8567)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFriendshipPoints .PetUIFriendshipBar .PetUIFriendshipBarBackground .PetUIFriendshipBarForeground {
-   background-color: #c16088;
-   box-shadow: inset 0 .4rem 0 0 #f38ab6, inset 0 -.4rem 0 0 #b64e6a;
-   height: 1.5rem;
-   position: relative;
-   transition: transform .25s ease-out
- }
+   .SmpRowText small.SmpListingFacts>span+span:before {
+     content: none
+   }
```

#### 660. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8569-L8577` → after: `L4004-L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4004-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4004-L4007) · [Before (L8569-L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8569-L8577)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFriendshipPoints .PetUIFriendshipBar .PetUIFriendshipBarBackground .PetUIFriendshipBarText {
-   font-size: 1rem;
-   left: 1vw;
-   margin: auto;
-   position: absolute;
-   top: 50%;
-   transform: translateY(-50%);
-   white-space: nowrap
- }
+   .SmpCardGrid {
+     gap: .4em;
+     grid-template-columns: repeat(auto-fill, minmax(8em, 1fr))
+   }
```

#### 661. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8579-L8588` → after: `L4009-L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4009-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4009-L4011) · [Before (L8579-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8579-L8588)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIHungry {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .4);
-   display: flex;
-   flex-direction: column;
-   grid-column: 4/span 2;
-   grid-row: 1/1;
-   height: 10rem;
-   justify-content: space-around
- }
+   .SmpRow {
+     flex-wrap: wrap
+   }
```

#### 662. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8590-L8594` → after: `L4013-L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4013-L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4013-L4019) · [Before (L8590-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8590-L8594)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIHungry .PetUIHungryTitle {
-   color: #f2f2f2;
-   font-size: 1rem;
-   font-weight: 700;
-   text-align: center
+   .SmpOrderRow .SmpChoice {
+     flex: 1 1
+   }
+ 
+   .SmpFormGrid {
+     grid-template-columns: 1fr
+   }
```

#### 663. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8597-L8603` → after: `L4022-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4022-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4022-L4037) · [Before (L8597-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8597-L8603)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIHungry .PetUIHungryCurrent {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   font-size: 1.5rem;
-   justify-content: center;
-   width: 100%
+ @media(max-height:500px)and (orientation:landscape) {
+   .SmpHeaderTitle p {
+     display: none
+   }
+ 
+   .SmpHeader {
+     padding: calc(.4em + var(--notchTop)) max(7rem + .5em, max(1em, (100% - 48em)/2 + 1em)) .4em max(1em, (100% - 48em)/2 + 1em)
+   }
+ 
+   .SmpHeaderTitle h2 {
+     font-size: 1.25em
+   }
+ 
+   .SmpScreen {
+     padding: .7em .8em 1em
+   }
```

#### 664. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8606-L8608` → after: `L4040-L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4040-L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4040-L4044) · [Before (L8606-L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8606-L8608)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIHungry .PetUIHungryCurrent .PetUIHungryIcon {
-   height: 3.5rem;
-   width: 3.5rem
+ @media(prefers-reduced-motion:reduce) {
+   .SmpShop * {
+     animation: none !important;
+     transition: none !important
+   }
```

#### 665. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8611-L8614` → after: `L4047-L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4047-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4047-L4051) · [Before (L8611-L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8611-L8614)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIHungry .PetUIHungryLevel {
-   font-size: 1.5rem;
-   height: 3rem;
-   text-align: center;
+ .LoadoutShopHost {
+   container: loadoutshop/inline-size;
+   font-size: max(1.2rem, 11px);
+   height: 100%;
+   position: relative;
```

#### 666. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8618-L8620` → after: `L4055-L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4055-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4055-L4060) · [Before (L8618-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8618-L8620)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIHungry .PetUIHungryNext {
-   font-size: .75rem;
-   text-align: center;
+ .LoadoutShop {
+   color: #fff;
+   display: grid;
+   grid-template: "head head" auto "slots picker" 1fr/14em 1fr;
+   height: 100%;
+   min-height: 0;
```

#### 667. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8624-L8626` → after: `L4064-L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4064-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4064-L4076) · [Before (L8624-L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8624-L8626)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIQuickStatsItem {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .4);
+ .LoadoutShop button {
+   color: inherit;
+   font: inherit;
+   letter-spacing: inherit
+ }
+ 
+ .LoadoutShop .LoadoutHeader {
+   align-content: center;
+   align-items: baseline;
+   background: rgba(46, 58, 102, .9);
+   border-bottom: 1px solid #101010;
+   box-sizing: border-box;
+   column-gap: .8em;
```

#### 668. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8628-L8630` → after: `L4078-L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4078-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4078-L4081) · [Before (L8628-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8628-L8630)

```diff
-   flex-direction: column;
-   grid-column-end: span 1;
-   justify-content: center
+   flex-wrap: wrap;
+   grid-area: head;
+   min-height: calc(4rem + max(1rem, 14px) + var(--notchTop));
+   padding: calc(.8em + var(--notchTop)) calc(7rem + 1em) .6em 1.2em
```

#### 669. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8633-L8635` → after: `L4084-L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4084-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4084-L4087) · [Before (L8633-L8635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8633-L8635)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIQuickStatsItem .PetUIQuickStatsIcon {
-   height: 2.5rem;
-   width: 2.5rem
+ @media(max-width:600px) {
+   .LoadoutShop .LoadoutHeader {
+     min-height: calc(max(4rem, 48px) + max(1rem, 14px) + var(--notchTop))
+   }
```

#### 670. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8638-L8641` → after: `L4090-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4090-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4090-L4094) · [Before (L8638-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8638-L8641)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIQuickStatsItem .PetUIQuickStatsValue {
-   color: #f2f2f2;
-   font-size: 1.25rem;
-   font-weight: 700
+ .LoadoutShop .LoadoutHeader h2 {
+   color: #ffb914;
+   font-size: 1.5em;
+   margin: 0;
+   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
```

#### 671. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8644-L8647` → after: `L4097-L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4097-L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4097-L4099) · [Before (L8644-L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8644-L8647)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIQuickStatsItem .PetUIQuickStatsValue .PetUIQuickStatsValueMax {
-   color: #838383;
-   font-size: 1rem;
-   font-weight: 400
+ .LoadoutShop .LoadoutHeader h2 .svg-inline--fa,
+ .LoadoutShop .LoadoutHeader h2.svg-inline--fa {
+   paint-order: stroke fill
```

#### 672. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8650-L8651` → after: `L4102-L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4102-L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4102-L4107) · [Before (L8650-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8650-L8651)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIQuickStatsItem.Disabled {
-   background-color: rgba(57, 73, 128, .2)
+ .LoadoutShop .LoadoutHeader h2 .svg-inline--fa path:only-of-type,
+ .LoadoutShop .LoadoutHeader h2.svg-inline--fa path:only-of-type {
+   stroke: #2e3a66;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 673. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8654-L8655` → after: `L4110-L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4110-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4110-L4113) · [Before (L8654-L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8654-L8655)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIQuickStatsItem.Disabled .PetUIQuickStatsIcon {
-   opacity: .25
+ .LoadoutShop .LoadoutHeader p {
+   color: #d2d2d2;
+   font-size: .9em;
+   margin: 0
```

#### 674. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8658-L8659` → after: `L4116-L4119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4116-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4116-L4119) · [Before (L8658-L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8658-L8659)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIQuickStatsItem.Disabled .PetUIQuickStatsValue {
-   opacity: 0
+ @media(max-width:600px) {
+   .LoadoutShop .LoadoutHeader {
+     padding-right: calc(5.5rem + 1em)
+   }
```

#### 675. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8662-L8663` → after: `L4122-L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4122-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4122-L4124) · [Before (L8662-L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8662-L8663)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFood {
-   background-color: rgba(57, 73, 128, .4);
+ .LoadoutShop .LoadoutSlots {
+   background: rgba(46, 58, 102, .9);
+   border-right: 1px solid #101010;
```

#### 676. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8666-L8669` → after: `L4127-L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4127-L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4127-L4132) · [Before (L8666-L8669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8666-L8669)

```diff
-   grid-column: 1/span 5;
-   height: 8.75rem;
-   padding: .5rem 1rem;
-   width: calc(100% - 2rem)
+   grid-area: slots;
+   min-height: 0;
+   overflow-y: auto;
+   padding: 1.2em;
+   scrollbar-color: #3c4b68 #2e3a66;
+   scrollbar-width: thin
```

#### 677. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8672-L8676` → after: `L4135-L4137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4135-L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4135-L4137) · [Before (L8672-L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8672-L8676)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFood .PetUIFoodSection {
-   display: flex;
-   flex-direction: row;
-   margin-bottom: .25rem;
-   width: 100%
+ .LoadoutShop .LoadoutSlots::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 678. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8679-L8685` → after: `L4140-L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4140-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4140-L4141) · [Before (L8679-L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8679-L8685)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFood .PetUIFoodSection .PetUIFoodTitle {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   height: 2rem;
-   justify-content: flex-start;
-   width: 10%
+ .LoadoutShop .LoadoutSlots::-webkit-scrollbar-track {
+   background-color: #2e3a66
```

#### 679. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8688-L8692` → after: `L4144-L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4144-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4144-L4146) · [Before (L8688-L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8688-L8692)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFood .PetUIFoodSection .PetUIFoodTitle .PetUIFoodTitleIcon {
-   border-right: 2px solid hsla(0, 0%, 100%, .333);
-   height: 2rem;
-   padding-right: .5rem;
-   width: 2rem
+ .LoadoutShop .LoadoutSlots::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 680. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8695` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4149) · [Before (L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8695)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFood .PetUIFoodSection .PetUIFoodItems {
+ .LoadoutShop .LoadoutSlot {
```

#### 681. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8698-L8701` → after: `L4159-L4170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4159-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4159-L4170) · [Before (L8698-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8698-L8701)

```diff
-   flex-direction: row;
-   height: 2rem;
-   justify-content: flex-start;
-   width: 90%
+   font: inherit;
+   gap: .7em;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   min-height: 3.6em;
+   padding: .45em .6em .45em .45em;
+   position: relative;
+   text-align: inherit;
+   text-align: left;
+   text-shadow: inherit;
+   text-transform: inherit
```

#### 682. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8704-L8707` → after: `L4173-L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4173-L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4173-L4178) · [Before (L8704-L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8704-L8707)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFood .PetUIFoodSection .PetUIFoodItems .PetUIFoodItem {
-   height: 2rem;
-   text-align: center;
-   width: 2rem
+ @media(pointer:coarse) {
+   .LoadoutShop .LoadoutSlot {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 683. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8710-L8718` → after: `L4181-L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4181-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4181-L4184) · [Before (L8710-L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8710-L8718)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops {
-   background-color: rgba(57, 73, 128, .4);
-   display: flex;
-   flex-direction: row;
-   gap: .5rem;
-   grid-column: 1/span 5;
-   height: 5.5rem;
-   justify-content: space-between;
-   width: 100%
+ @media(hover:hover) {
+   .LoadoutShop .LoadoutSlot:hover {
+     background: #425595
+   }
```

#### 684. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8721-L8730` → after: `L4187-L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4187-L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4187-L4188) · [Before (L8721-L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8721-L8730)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   height: 4.5rem;
-   justify-content: flex-start;
-   padding-bottom: .5rem;
-   padding-top: .5rem;
-   width: 20%
+ .LoadoutShop .LoadoutSlot.pad-focused {
+   background: #425595
```

#### 685. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8733-L8734` → after: `L4191-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4191-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4191-L4194) · [Before (L8733-L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8733-L8734)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer.Selected {
-   background-color: rgba(57, 73, 128, .6)
+ @media(hover:none) {
+   .LoadoutShop .LoadoutSlot:active {
+     background: #425595
+   }
```

#### 686. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8737-L8745` → after: `L4197-L4224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4197-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4197-L4224) · [Before (L8737-L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8737-L8745)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer .PetUIFeedDropHearts {
-   align-content: center;
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   flex-wrap: wrap;
-   height: 1.5rem;
-   justify-content: center;
-   width: 100%
+ .LoadoutShop .LoadoutSlot.LoadoutSlotSelected {
+   background: #2e80ee;
+   outline: 2px solid #ffb914;
+   outline-offset: -2px
+ }
+ 
+ .LoadoutShop .LoadoutSlot.LoadoutSlotEmpty .LoadoutSlotText b {
+   color: #d2d2d2
+ }
+ 
+ .LoadoutShop .LoadoutSlot .LoadoutSlotArt {
+   background: #171d33;
+   display: grid;
+   flex: none;
+   font-size: 1.1em;
+   height: 2.7em;
+ ... (12 more added lines; see GitHub link above)
```

#### 687. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8748-L8751` → after: `L4227-L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4227-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4227-L4230) · [Before (L8748-L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8748-L8751)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer .PetUIFeedDropHearts .PetUIFeedDropHeart {
-   flex: 0 0 auto;
-   height: 1rem;
-   width: 1rem
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText {
+   display: flex;
+   flex-direction: column;
+   min-width: 0
```

#### 688. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8754-L8756` → after: `L4233-L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4233-L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4233-L4238) · [Before (L8754-L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8754-L8756)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer .PetUIFeedDropHearts .PetUIFeedDropHeart .TwoDImageIcon {
-   height: 100%;
-   width: 100%
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText small {
+   color: #77e3a7;
+   font-size: .7em;
+   font-weight: 800;
+   letter-spacing: .08em;
+   text-transform: uppercase
```

#### 689. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8759-L8766` → after: `L4241-L4243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4241-L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4241-L4243) · [Before (L8759-L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8759-L8766)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer .PetUIFeedDropItems {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   height: 3.5rem;
-   justify-content: center;
-   padding-top: .25rem;
-   width: 100%
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText small:lang(ar),
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText small:lang(hi) {
+   letter-spacing: normal
```

#### 690. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8769-L8771` → after: `L4246-L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4246-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4246-L4251) · [Before (L8769-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8769-L8771)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer .PetUIFeedDropItems .PetUIFoodItem {
-   height: 3.5rem;
-   width: 3.5rem
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText b {
+   font-size: 1.05em;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33;
+   white-space: nowrap
```

#### 691. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8774-L8781` → after: `L4254-L4256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4254-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4254-L4256) · [Before (L8774-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8774-L8781)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer .PetUIRandomFeedDrops {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   font-size: .5rem;
-   justify-content: center;
-   padding-top: .25rem;
-   width: 100%
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText b .svg-inline--fa,
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText b.svg-inline--fa {
+   paint-order: stroke fill
```

#### 692. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8784-L8786` → after: `L4259-L4264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4259-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4259-L4264) · [Before (L8784-L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8784-L8786)

```diff
- .PetUI .PetUIContainer .PetUIInformation .PetUIFeedDrops .PetUIFeedDropContainer .PetUIRandomFeedDrops .PetUIRandomFeedDrop {
-   height: 1.5rem;
-   width: 1.5rem
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText b .svg-inline--fa path:only-of-type,
+ .LoadoutShop .LoadoutSlot .LoadoutSlotText b.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 693. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8789` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4267) · [Before (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8789)

```diff
- .PetUIFoodItemRandomItem {
+ .LoadoutShop .LoadoutStep {
```

#### 694. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8792-L8794` → after: `L4271-L4273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4271-L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4271-L4273) · [Before (L8792-L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8792-L8794)

```diff
-   flex-direction: row;
-   height: 1.5rem;
-   justify-content: flex-start
+   font-size: .85em;
+   gap: .5em;
+   padding: .3em 0 .3em 1.1em
```

#### 695. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8797-L8799` → after: `L4276-L4278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4276-L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4276-L4278) · [Before (L8797-L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8797-L8799)

```diff
- .PetUIFoodItemRandomItem .PetUIFoodItemRandomIcon {
-   height: 1.5rem;
-   width: 1.5rem
+ .LoadoutShop .LoadoutStep .LoadoutStepArrow {
+   color: #adadad;
+   rotate: 90deg
```

#### 696. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8802-L8803` → after: `L4281-L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4281-L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4281-L4286) · [Before (L8802-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8802-L8803)

```diff
- .PetUIFoodItemRandomItem .PetUIFoodItemRandomDescription {
-   padding-left: .5rem
+ .LoadoutShop .LoadoutStep span {
+   align-items: center;
+   display: inline-flex;
+   font-weight: 800;
+   gap: .3em;
+   white-space: nowrap
```

#### 697. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8806-L8809` → after: `L4289-L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4289-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4289-L4291) · [Before (L8806-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8806-L8809)

```diff
- .GameBackgroundScreen.CodeEditorBg {
-   background-color: #282c34;
-   flex-direction: column;
-   z-index: 16
+ .LoadoutShop .LoadoutStep.LoadoutStepReached,
+ .LoadoutShop .LoadoutStep.LoadoutStepReached .LoadoutStepArrow {
+   color: #1dd06d
```

#### 698. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8812` → after: `L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4294) · [Before (L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8812)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMainArea {
+ .LoadoutShop .LoadoutPicker {
```

#### 699. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8814-L8816` → after: `L4296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4296) · [Before (L8814-L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8814-L8816)

```diff
-   display: flex;
-   flex: 1 1;
-   gap: 0;
+   grid-area: picker;
```

#### 700. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8818-L8821` → after: `L4298-L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4298-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4298-L4304) · [Before (L8818-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8818-L8821)

```diff
-   padding-left: var(--notchLeft);
-   padding-right: var(--notchRight);
-   position: relative;
-   width: 100%
+   min-width: 0;
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: 1.2em 1.2em 1.5em;
+   scrollbar-color: #3c4b68 #2e3a66;
+   scrollbar-width: thin;
+   touch-action: pan-y
```

#### 701. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8824-L8828` → after: `L4307-L4309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4307-L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4307-L4309) · [Before (L8824-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8824-L8828)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMainArea .LogoLoader {
-   align-self: center;
-   font-size: 4rem;
-   justify-self: center;
-   margin-top: 4rem
+ .LoadoutShop .LoadoutPicker::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
```

#### 702. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8831-L8833` → after: `L4312-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4312-L4313) · [Before (L8831-L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8831-L8833)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMainArea .CodeEditorPanelLoading {
-   display: flex;
-   flex-direction: column
+ .LoadoutShop .LoadoutPicker::-webkit-scrollbar-track {
+   background-color: #2e3a66
```

#### 703. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8836-L8841` → after: `L4316-L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4316-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4316-L4318) · [Before (L8836-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8836-L8841)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorContent {
-   background-color: #282c34;
-   flex: 1 1;
-   min-height: 0;
-   min-width: 160px;
-   position: relative
+ .LoadoutShop .LoadoutPicker::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+   border-radius: 0
```

#### 704. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8844-L8845` → after: `L4321-L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4321-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4321-L4323) · [Before (L8844-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8844-L8845)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorContent .cm-editor {
-   height: 100%
+ .LoadoutShop .LoadoutPicker {
+   contain: layout style paint;
+   isolation: isolate
```

#### 705. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8848-L8850` → after: `L4326-L4329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4326-L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4326-L4329) · [Before (L8848-L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8848-L8850)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorContent .CodeEditorTooltip {
-   font-family: monospace;
-   padding: 1rem
+ .LoadoutShop .LoadoutPickerNote {
+   color: #d2d2d2;
+   font-size: .9em;
+   margin: 0 0 .7em
```

#### 706. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8853-L8861` → after: `L4332-L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4332-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4332-L4333) · [Before (L8853-L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8853-L8861)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar {
-   display: flex;
-   justify-content: space-between;
-   left: var(--notchLeft);
-   pointer-events: none;
-   position: absolute;
-   right: var(--notchRight);
-   top: var(--notchTop);
-   z-index: 3
+ .LoadoutShop .LoadoutPickerNote .LoadoutGold {
+   color: #ffb914
```

#### 707. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8864-L8869` → after: `L4336-L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4336-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4336-L4339) · [Before (L8864-L8869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8864-L8869)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopLeft {
-   align-items: center;
-   display: flex;
-   padding: 1rem;
-   pointer-events: auto
- }
+ @container loadoutshop (max-width: 44em) {
+   .LoadoutShop {
+     grid-template: "head" auto "slots" auto "picker" 1fr/1fr
+   }
```

#### 708. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8871-L8875` → after: `L4341-L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4341-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4341-L4348) · [Before (L8871-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8871-L8875)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight {
-   align-items: center;
-   display: flex;
-   pointer-events: auto
- }
+   .LoadoutShop .LoadoutSlots {
+     align-items: stretch;
+     border-bottom: 1px solid #101010;
+     border-right: 0;
+     flex-direction: row;
+     overflow: visible;
+     padding: .6em 1.2em
+   }
```

#### 709. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8877-L8879` → after: `L4350-L4353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4350-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4350-L4353) · [Before (L8877-L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8877-L8879)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorHelpButton {
-   font-size: 3rem
- }
+   .LoadoutShop .LoadoutSlot {
+     flex: 1 1;
+     min-width: 0
+   }
```

#### 710. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8881-L8882` → after: `L4355-L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4355-L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4355-L4364) · [Before (L8881-L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8881-L8882)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorHelpButton .ButtonBody {
-   padding: 0
+   .LoadoutShop .LoadoutStep {
+     flex-direction: column;
+     gap: .1em;
+     justify-content: center;
+     padding: 0 .35em
+   }
+ 
+   .LoadoutShop .LoadoutStep .LoadoutStepArrow {
+     rotate: none
+   }
```

#### 711. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8885-L8887` → after: `L4367-L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4367-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4367-L4391) · [Before (L8885-L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8885-L8887)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorHelpButton .ButtonBody .CodeEditorHelpButtonInner {
-   padding: .15em .3em;
-   text-shadow: -2px -2px 0 #303a59, -2px -1px 0 #303a59, -2px 0 0 #303a59, -2px 1px 0 #303a59, -2px 2px 0 #303a59, -1px -2px 0 #303a59, -1px -1px 0 #303a59, -1px 0 0 #303a59, -1px 1px 0 #303a59, -1px 2px 0 #303a59, 0 -2px 0 #303a59, 0 -1px 0 #303a59, 0 0 0 #303a59, 0 1px 0 #303a5 … [truncated]
+ @media(orientation:portrait)and (max-width:600px) {
+   .LoadoutShop {
+     grid-template: "head" auto "slots" auto "picker" 1fr/minmax(0, 1fr)
+   }
+ 
+   .LoadoutShop .LoadoutSlots {
+     flex-direction: column;
+     max-height: 15em;
+     overflow-y: auto
+   }
+ 
+   .LoadoutShop .LoadoutSlot {
+     flex: none
+   }
+ 
+   .LoadoutShop .LoadoutStep {
+ ... (9 more added lines; see GitHub link above)
```

#### 712. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8890-L8892` → after: `L4394-L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4394-L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4394-L4398) · [Before (L8890-L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8890-L8892)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorHelpButton .ButtonBody .CodeEditorHelpButtonInner .svg-inline--fa,
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorHelpButton .ButtonBody .CodeEditorHelpButtonInner.svg-inline--fa {
-   paint-order: stroke fill
+ @media(orientation:landscape)and (max-height:500px) {
+   .LoadoutShop .LoadoutSlot {
+     min-height: 3em;
+     padding-block: .3em
+   }
```

#### 713. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8895-L8900` → after: `L4401-L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4401-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4401-L4406) · [Before (L8895-L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8895-L8900)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorHelpButton .ButtonBody .CodeEditorHelpButtonInner .svg-inline--fa path:only-of-type,
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorHelpButton .ButtonBody .CodeEditorHelpButtonInner.svg-inline--fa path:only-of-type {
-   stroke: #303a59;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 4px;
-   stroke-linejoin: round
+ @media(orientation:landscape)and (max-height:500px)and (pointer:coarse) {
+   .LoadoutShop .LoadoutSlot {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 714. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8903-L8905` → after: `L4409-L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4409-L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4409-L4412) · [Before (L8903-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8903-L8905)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorCloseButtonClickZone {
-   cursor: pointer;
-   padding: 1rem
+ @media(orientation:landscape)and (max-height:500px) {
+   .LoadoutShop .LoadoutStep {
+     padding-block: .15em
+   }
```

#### 715. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8908-L8909` → after: `L4415-L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4415-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4415-L4419) · [Before (L8908-L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8908-L8909)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTopBar .CodeEditorTopRight .CodeEditorCloseButtonClickZone .CodeEditorCloseButton {
-   font-size: 3rem
+ .LoadoutShop .LoadoutGunGrid {
+   grid-gap: .7em;
+   display: grid;
+   gap: .7em;
+   grid-template-columns: repeat(auto-fill, minmax(12.5em, 1fr))
```

#### 716. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8912-L8920` → after: `L4422-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4422-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4422-L4426) · [Before (L8912-L8920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8912-L8920)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorTitle {
-   background-color: #3c4b68;
-   color: #fff;
-   font-size: 2rem;
-   font-weight: 700;
-   padding-bottom: .5rem;
-   padding-top: calc(.5rem + var(--notchTop));
-   text-align: center;
-   width: 100%
+ .LoadoutShop .LoadoutPerkGrid {
+   grid-gap: .7em;
+   display: grid;
+   gap: .7em;
+   grid-template-columns: repeat(auto-fill, minmax(15em, 1fr))
```

#### 717. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8923-L8925` → after: `L4429-L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4429-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4429-L4431) · [Before (L8923-L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8923-L8925)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMessage {
-   align-items: center;
-   bottom: 0;
+ .LoadoutShop .LoadoutCard {
+   background: #394980;
+   border: 2px solid #101010;
```

#### 718. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8927-L8932` → after: `L4433-L4436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4433-L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4433-L4436) · [Before (L8927-L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8927-L8932)

```diff
-   height: 2rem;
-   justify-content: center;
-   pointer-events: none;
-   position: absolute;
-   width: 100%;
-   z-index: 5
+   flex-direction: column;
+   gap: .5em;
+   padding: .6em;
+   position: relative
```

#### 719. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8935-L8945` → after: `L4439-L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4439-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4439-L4441) · [Before (L8935-L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8935-L8945)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMessage .CodeEditorMessageText {
-   background-color: #ffb914;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   color: #000;
-   font-size: 1.5rem;
-   height: 100%;
-   padding-bottom: .5rem;
-   padding-top: .5rem;
-   text-align: center;
-   width: 100%
+ .LoadoutShop .LoadoutCard.LoadoutCardEquipped {
+   outline: 2px solid #ffb914;
+   outline-offset: -2px
```

#### 720. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8948-L8949` → after: `L4444-L4448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4444-L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4444-L4448) · [Before (L8948-L8949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8948-L8949)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMessage.CodeEditorMessageHidden {
-   display: none
+ .LoadoutShop .LoadoutCard .LoadoutCardLock {
+   color: #d2d2d2;
+   position: absolute;
+   right: .5em;
+   top: .5em
```

#### 721. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8952-L8954` → after: `L4451-L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4451-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4451-L4454) · [Before (L8952-L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8952-L8954)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMessage.CodeEditorMessageSuccess .CodeEditorMessageText {
-   background-color: #1dd06d;
-   color: #000
+ .LoadoutShop .LoadoutCard .LoadoutCardTitle {
+   display: flex;
+   flex-direction: column;
+   min-width: 0
```

#### 722. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8957-L8969` → after: `L4457-L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4457-L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4457-L4459) · [Before (L8957-L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8957-L8969)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorButtons {
-   align-items: center;
-   background-color: #3c4b68;
-   box-sizing: border-box;
-   display: flex;
-   gap: .5rem;
-   justify-content: center;
-   padding: .75rem;
-   padding-bottom: calc(.75rem + var(--notchBottom));
-   padding-left: calc(6rem + var(--notchLeft));
-   padding-right: calc(6rem + var(--notchRight));
-   position: relative;
-   width: 100%
+ .LoadoutShop .LoadoutCard .LoadoutCardTitle b {
+   font-size: 1.1em;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
```

#### 723. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8972-L8980` → after: `L4462-L4464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4462-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4462-L4464) · [Before (L8972-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8972-L8980)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorEngineNotice,
- .GameBackgroundScreen.CodeEditorBg .CodeEditorLengthNotice {
-   background-color: #303a59;
-   box-sizing: border-box;
-   color: #fff;
-   font-size: 1.1rem;
-   padding: .4rem 1rem;
-   text-align: center;
-   width: 100%
+ .LoadoutShop .LoadoutCard .LoadoutCardTitle b .svg-inline--fa,
+ .LoadoutShop .LoadoutCard .LoadoutCardTitle b.svg-inline--fa {
+   paint-order: stroke fill
```

#### 724. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8983-L8985` → after: `L4467-L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4467-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4467-L4472) · [Before (L8983-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8983-L8985)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorEngineNotice.CodeEditorLengthCounter,
- .GameBackgroundScreen.CodeEditorBg .CodeEditorLengthNotice.CodeEditorLengthCounter {
-   color: #cfcfcf
+ .LoadoutShop .LoadoutCard .LoadoutCardTitle b .svg-inline--fa path:only-of-type,
+ .LoadoutShop .LoadoutCard .LoadoutCardTitle b.svg-inline--fa path:only-of-type {
+   stroke: #171d33;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 725. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8988-L8996` → after: `L4475-L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4475-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4475-L4477) · [Before (L8988-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8988-L8996)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorEngineNotice .CodeEditorEngineNoticeLink,
- .GameBackgroundScreen.CodeEditorBg .CodeEditorLengthNotice .CodeEditorEngineNoticeLink {
-   background: none;
-   border: none;
-   color: #ffb914;
-   cursor: pointer;
-   font: inherit;
-   padding: 0;
-   text-decoration: underline
+ .LoadoutShop .LoadoutCard .LoadoutCardTitle small {
+   color: #d2d2d2;
+   font-size: .8em
```

#### 726. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L8999-L9001` → after: `L4480-L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4480-L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4480-L4482) · [Before (L8999-L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L8999-L9001)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreButton {
-   position: absolute;
-   right: calc(1.25rem + var(--notchRight))
+ .LoadoutShop .LoadoutGunArt {
+   background: #171d33;
+   height: 4em
```

#### 727. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9004-L9006` → after: `L4485-L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4485-L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4485-L4491) · [Before (L9004-L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9004-L9006)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorThemeButton {
-   left: calc(1.25rem + var(--notchLeft));
-   position: absolute
+ .LoadoutShop .LoadoutGunArt .GunItem {
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: contain;
+   height: 3em;
+   padding-bottom: 0;
+   width: 6em
```

#### 728. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9009-L9010` → after: `L4494-L4501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4494-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4494-L4501) · [Before (L9009-L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9009-L9010)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptionsPopup .MiddleScreenPopupBackground {
-   z-index: 4
+ .LoadoutShop .LoadoutStats {
+   grid-column-gap: .6em;
+   grid-row-gap: .3em;
+   align-items: center;
+   column-gap: .6em;
+   display: grid;
+   grid-template-columns: auto 1fr;
+   row-gap: .3em
```

#### 729. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9013-L9014` → after: `L4504-L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4504-L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4504-L4505) · [Before (L9013-L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9013-L9014)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorButton {
-   font-size: 1rem
+ .LoadoutShop .LoadoutStats .LoadoutStat {
+   display: contents
```

#### 730. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9017-L9018` → after: `L4508-L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4508-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4508-L4513) · [Before (L9017-L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9017-L9018)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorButton .ButtonBody {
-   padding: .7rem 1.4rem
+ .LoadoutShop .LoadoutStats .LoadoutStat span {
+   color: #f6f6f6;
+   font-size: .65em;
+   font-weight: 800;
+   letter-spacing: .08em;
+   text-transform: uppercase
```

#### 731. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9021-L9027` → after: `L4516-L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4516-L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4516-L4518) · [Before (L9021-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9021-L9027)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptions {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 1.25rem;
-   min-width: 24rem;
-   padding: .5rem
+ .LoadoutShop .LoadoutStats .LoadoutStat span:lang(ar),
+ .LoadoutShop .LoadoutStats .LoadoutStat span:lang(hi) {
+   letter-spacing: normal
```

#### 732. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9030-L9033` → after: `L4521-L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4521-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4521-L4523) · [Before (L9030-L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9030-L9033)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptions .CodeEditorMoreOptionsTitle {
-   font-size: 1.5rem;
-   font-weight: 700;
-   padding: 0 2rem
+ .LoadoutShop .LoadoutStats .LoadoutBar {
+   background: #171d33;
+   height: .45em
```

#### 733. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9036-L9040` → after: `L4526-L4529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4526-L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4526-L4529) · [Before (L9036-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9036-L9040)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptions .CodeEditorMoreOptionsRow {
-   align-items: center;
-   display: flex;
-   gap: .75rem;
-   justify-content: center
+ .LoadoutShop .LoadoutStats .LoadoutBar i {
+   background: #fff;
+   display: block;
+   height: 100%
```

#### 734. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9043-L9046` → after: `L4532-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4532-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4532-L4533) · [Before (L9043-L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9043-L9046)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptions .CodeEditorMoreOptionsRow .CodeEditorOptionText {
-   display: flex;
-   flex-direction: column;
-   gap: .25rem
+ .LoadoutShop .LoadoutStats .LoadoutBar i.LoadoutBarBetter {
+   background: #1dd06d
```

#### 735. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9049-L9051` → after: `L4536-L4537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4536-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4536-L4537) · [Before (L9049-L9051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9049-L9051)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptions .CodeEditorMoreOptionsRow .CodeEditorOptionHint {
-   color: #cfcfcf;
-   font-size: .9rem
+ .LoadoutShop .LoadoutStats .LoadoutBar i.LoadoutBarWorse {
+   background: #ee6f6f
```

#### 736. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9054-L9055` → after: `L4540-L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4540-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4540-L4544) · [Before (L9054-L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9054-L9055)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptions .CodeEditorOptionSwitch {
-   cursor: pointer
+ .LoadoutShop .LoadoutPerkCard {
+   grid-column-gap: .7em;
+   column-gap: .7em;
+   display: grid;
+   grid-template: "icon title" auto "foot foot" auto/auto 1fr
```

#### 737. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9058-L9059` → after: `L4547-L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4547-L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4547-L4554) · [Before (L9058-L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9058-L9059)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptions .Label {
-   white-space: nowrap
+ .LoadoutShop .LoadoutPerkCard .LoadoutPerkIcon {
+   background: #171d33;
+   display: grid;
+   font-size: 1.1em;
+   grid-area: icon;
+   height: 2.8em;
+   place-items: center;
+   width: 2.8em
```

#### 738. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9062-L9063` → after: `L4557-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4557-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4557-L4559) · [Before (L9062-L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9062-L9063)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorMoreOptions .CodeEditorVariationInput {
-   width: 9rem
+ .LoadoutShop .LoadoutPerkCard .LoadoutCardTitle {
+   grid-area: title;
+   padding-right: 1.2em
```

#### 739. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9066-L9076` → after: `L4562-L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4562-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4562-L4563) · [Before (L9066-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9066-L9076)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorPresence {
-   align-items: center;
-   background-color: #3c4b68;
-   box-sizing: border-box;
-   display: flex;
-   flex-shrink: 0;
-   gap: .4rem;
-   height: 2.6rem;
-   justify-content: center;
-   padding: .3rem .5rem;
-   width: 100%
+ .LoadoutShop .LoadoutPerkCard .LoadoutCardFoot {
+   grid-area: foot
```

#### 740. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9079` → after: `L4566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4566) · [Before (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9079)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorPresence .PresenceIcon {
+ .LoadoutShop .LoadoutCardFoot {
```

#### 741. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9084-L9087` → after: `L4569-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4569-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4569-L4572) · [Before (L9084-L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9084-L9087)

```diff
-   height: calc(100% - .4rem);
-   justify-content: center;
-   padding: .2rem;
-   position: relative
+   gap: .5em;
+   justify-content: space-between;
+   margin-top: auto;
+   min-height: 2.4em
```

#### 742. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9090-L9091` → after: `L4575-L4580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4575-L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4575-L4580) · [Before (L9090-L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9090-L9091)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorPresence .PresenceIcon.Viewer {
-   opacity: .45
+ .LoadoutShop .LoadoutCardFoot .LoadoutCardState {
+   color: #f6f6f6;
+   font-size: .75em;
+   font-weight: 800;
+   letter-spacing: .08em;
+   text-transform: uppercase
```

#### 743. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9094-L9106` → after: `L4583-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4583-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4583-L4595) · [Before (L9094-L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9094-L9106)

```diff
- .GameBackgroundScreen.CodeEditorBg .CodeEditorPresence .PresenceTooltip {
-   bottom: 100%;
-   color: #fff;
-   font-size: .85rem;
-   left: 50%;
-   margin-bottom: .5rem;
-   opacity: .85;
-   padding: .2rem .5rem;
-   pointer-events: none;
-   position: absolute;
-   transform: translateX(-50%);
-   white-space: nowrap;
-   z-index: 2
+ .LoadoutShop .LoadoutCardFoot .LoadoutCardState:lang(ar),
+ .LoadoutShop .LoadoutCardFoot .LoadoutCardState:lang(hi) {
+   letter-spacing: normal
+ }
+ 
+ .LoadoutShop .LoadoutCardFoot .LoadoutCardState {
+   align-items: center;
+   display: inline-flex;
+   gap: .35em
+ }
+ 
+ .LoadoutShop .LoadoutCardFoot .LoadoutCardState.LoadoutCardStateEquipped {
+   color: #ffb914
```

#### 744. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9109-L9115` → after: `L4598-L4607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4598-L4607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4598-L4607) · [Before (L9109-L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9109-L9115)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight {
-   --codeTooltipText: #383a42;
-   --codeTooltipParameterName: #c45500;
-   --codeTooltipParameter: #0184bc;
-   --codeTooltipSuffix: #a626a4;
-   --codeTooltipDocs: #696c77;
-   background-color: #fafafa
+ .LoadoutShop .LoadoutCardFoot .LoadoutPrice {
+   align-items: center;
+   background: #171d33;
+   color: #ffb914;
+   display: inline-flex;
+   font-size: 1.05em;
+   font-weight: 800;
+   gap: .3em;
+   padding: .15em .45em;
+   white-space: nowrap
```

#### 745. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9118-L9119` → after: `L4610-L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4610-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4610-L4611) · [Before (L9118-L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9118-L9119)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .NewButton {
-   color: #fff
+ .LoadoutShop .LoadoutCardFoot .LoadoutPrice.LoadoutPriceShort {
+   color: #f39898
```

#### 746. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9122-L9123` → after: `L4614-L4618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4614-L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4614-L4618) · [Before (L9122-L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9122-L9123)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorContent {
-   background-color: #fafafa
+ .LoadoutShop .LoadoutCardFoot .LoadoutPrice .LoadoutPriceIcon {
+   display: inline-grid;
+   height: 1.1em;
+   place-items: center;
+   width: 1.1em
```

#### 747. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9126-L9129` → after: `L4621-L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4621-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4621-L4624) · [Before (L9126-L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9126-L9129)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorButtons,
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorPresence,
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorTitle {
-   background-color: #dde2ec
+ .LoadoutShop .LoadoutCardFoot .LoadoutCardButton {
+   font-size: .9em;
+   min-height: 2.2em;
+   padding: 0 .9em
```

#### 748. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9132-L9133` → after: `L4627-L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4627-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4627-L4632) · [Before (L9132-L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9132-L9133)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorTitle {
-   color: #383a42
+ @media(pointer:coarse) {
+   .LoadoutShop .LoadoutCardFoot .LoadoutCardButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 749. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9136-L9140` → after: `L4635-L4639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4635-L4639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4635-L4639) · [Before (L9136-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9136-L9140)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorEngineNotice,
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorLengthNotice {
-   background-color: #e8ebf2;
-   color: #383a42
- }
+ @media(orientation:landscape)and (max-height:500px) {
+   .LoadoutShop .LoadoutCard {
+     gap: .35em;
+     padding: .45em
+   }
```

#### 750. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9142-L9145` → after: `L4641-L4643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4641-L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4641-L4643) · [Before (L9142-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9142-L9145)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorEngineNotice.CodeEditorLengthCounter,
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorLengthNotice.CodeEditorLengthCounter {
-   color: #383a42
- }
+   .LoadoutShop .LoadoutGunArt {
+     height: 2.8em
+   }
```

#### 751. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9147-L9150` → after: `L4645-L4648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4645-L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4645-L4648) · [Before (L9147-L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9147-L9150)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorEngineNotice .CodeEditorEngineNoticeLink,
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .CodeEditorLengthNotice .CodeEditorEngineNoticeLink {
-   color: #8f6400
- }
+   .LoadoutShop .LoadoutGunArt .GunItem {
+     height: 2.2em;
+     width: 4.4em
+   }
```

#### 752. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9152-L9153` → after: `L4650-L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4650-L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4650-L4653) · [Before (L9152-L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9152-L9153)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight ::-webkit-scrollbar-thumb {
-   background-color: rgba(34, 40, 59, .3)
+   .LoadoutShop .LoadoutPerkCard .LoadoutPerkIcon {
+     height: 2.4em;
+     width: 2.4em
+   }
```

#### 753. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9156-L9157` → after: `L4656-L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4656-L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4656-L4667) · [Before (L9156-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9156-L9157)

```diff
- .GameBackgroundScreen.CodeEditorBg.CodeEditorLight .GenericPopup ::-webkit-scrollbar-thumb {
-   background-color: hsla(0, 0%, 95%, .3)
+ .BedwarsShopHost {
+   container-type: size;
+   contain-intrinsic-size: 90vw 60vh;
+   --bwBar: 14px;
+   align-items: center;
+   align-self: stretch;
+   color: #fff;
+   display: flex;
+   flex: 1 1;
+   font-size: max(1.2rem, 12px);
+   min-width: 0;
+   position: relative
```

#### 754. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9160-L9162` → after: `L4670-L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4670-L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4670-L4671) · [Before (L9160-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9160-L9162)

```diff
- .GameBackgroundScreen.CodeEditorBg.WorldShown {
-   --worldShownBg: #282c34;
-   background-color: transparent
+ .BedwarsShopHost.BedwarsShopTouch {
+   --bwBar: 24px
```

#### 755. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9165-L9166` → after: `L4674-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4674-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4674-L4675) · [Before (L9165-L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9165-L9166)

```diff
- .GameBackgroundScreen.CodeEditorBg.WorldShown.CodeEditorLight {
-   --worldShownBg: #fafafa
+ .BedwarsShopHost.BedwarsShopScrolls .BedwarsShop {
+   --bwBarSpace: calc(var(--bwBar) + var(--bwGap))
```

#### 756. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9169-L9170` → after: `L4678-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4678-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4678-L4679) · [Before (L9169-L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9169-L9170)

```diff
- .GameBackgroundScreen.CodeEditorBg.WorldShown .CodeEditorMainArea {
-   background: linear-gradient(to right, var(--worldShownBg) var(--notchLeft), transparent var(--notchLeft), transparent calc(100% - var(--notchRight)), var(--worldShownBg) calc(100% - var(--notchRight)))
+ .BedwarsShopHost:not(.BedwarsShopScrolls) .BedwarsShopRows {
+   padding-right: calc(var(--bwBar) + var(--bwGap))
```

#### 757. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9173` → after: `L4682-L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4682-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4682-L4712) · [Before (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9173)

```diff
- .cm-remote-cursor-wrapper {
+ .BedwarsShopHost button {
+   color: inherit;
+   font: inherit;
+   letter-spacing: inherit
+ }
+ 
+ .BedwarsShopHost .BedwarsShop {
+   --bwGap: max(0.4em, 5px);
+   --bwPad: max(0.55em, 6px);
+   --bwTab: max(3.4em, 44px);
+   --bwMargin: max(0.5em, 6px);
+   --bwBarSpace: 0px;
+   --bwTileCap: 10.5em;
+   --bwCloseW: 7rem;
+   --bwCloseH: 4rem;
+   --bwTop: var(--notchTop);
+ ... (15 more added lines; see GitHub link above)
```

#### 758. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9177-L9196` → after: `L4716-L4720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4716-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4716-L4720) · [Before (L9177-L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9177-L9196)

```diff
- .cm-remote-cursor-wrapper .cm-remote-cursor {
-   border-left: 2px solid;
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 2px
- }
- 
- .cm-remote-cursor-wrapper .cm-remote-cursor-name {
-   animation: cursorNameFade 2s forwards;
-   bottom: 100%;
-   color: #fff;
-   font-size: .7rem;
-   left: -1px;
-   padding: .1rem .25rem;
- ... (4 more removed lines; see GitHub link above)
+ @container (max-width: 1000px) {
+   .BedwarsShopHost .BedwarsShop {
+     --bwTileCap: 8.5em;
+     --bwLeft: calc(var(--bwMargin) + var(--notchLeft))
+   }
```

#### 759. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9199-L9200` → after: `L4723-L4727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4723-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4723-L4727) · [Before (L9199-L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9199-L9200)

```diff
- .cm-remote-selection {
-   mix-blend-mode: multiply
+ @media(max-width:600px) {
+   .BedwarsShopHost .BedwarsShop {
+     --bwCloseW: 5.5rem;
+     --bwCloseH: max(4rem, 48px)
+   }
```

#### 760. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9203-L9205` → after: `L4730-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4730-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4730-L4733) · [Before (L9203-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9203-L9205)

```diff
- @keyframes cursorNameFade {
-   0% {
-     opacity: 1
+ @media(orientation:portrait)and (max-width:600px) {
+   .BedwarsShopHost .BedwarsShop {
+     --bwTop: calc(var(--notchTop) + var(--bwCloseH) + var(--bwGap));
+     --bwRight: var(--bwMargin)
```

#### 761. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9208-L9210` → after: `L4737-L4741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4737-L4741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4737-L4741) · [Before (L9208-L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9208-L9210)

```diff
-   70% {
-     opacity: 1
-   }
+ .BedwarsShopHost .BedwarsShop .BedwarsShopClose {
+   left: calc(100% + 1px);
+   position: absolute;
+   top: -1px
+ }
```

#### 762. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9212-L9213` → after: `L4743-L4748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4743-L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4743-L4748) · [Before (L9212-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9212-L9213)

```diff
-   to {
-     opacity: 0
+ @media(orientation:portrait)and (max-width:600px) {
+   .BedwarsShopHost .BedwarsShop .BedwarsShopClose {
+     bottom: calc(100% + 1px + var(--bwGap));
+     left: auto;
+     right: -1px;
+     top: auto
```

#### 763. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9217` → after: `L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4752) · [Before (L9217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9217)

```diff
- .CodeEditorDirectorySyncPrompt {
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead {
```

#### 764. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9220-L9223` → after: `L4756-L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4756-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4756-L4759) · [Before (L9220-L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9220-L9223)

```diff
-   flex-direction: column;
-   gap: 1.25rem;
-   padding: .5rem;
-   width: min(70vw, 70rem)
+   flex-wrap: wrap;
+   gap: var(--bwPad);
+   justify-content: space-between;
+   min-height: var(--bwTab)
```

#### 765. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9226-L9228` → after: `L4762-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4762-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4762-L4765) · [Before (L9226-L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9226-L9228)

```diff
- .CodeEditorDirectorySyncPrompt .CodeEditorDirectorySyncPromptTitle {
-   font-size: 2rem;
-   font-weight: 700
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs {
+   display: flex;
+   flex-wrap: wrap;
+   gap: var(--bwGap)
```

#### 766. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9231-L9234` → after: `L4768-L4774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4768-L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4768-L4774) · [Before (L9231-L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9231-L9234)

```diff
- .CodeEditorDirectorySyncPrompt .CodeEditorDirectorySyncPromptBody {
-   font-size: 1.25rem;
-   padding-bottom: 2rem;
-   text-align: center
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs.BedwarsShopTabsNamed {
+   display: grid;
+   flex: 1 1 auto;
+   grid-auto-columns: minmax(max-content, 1fr);
+   grid-auto-flow: column;
+   max-width: max-content;
+   width: min-content
```

#### 767. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9237-L9244` → after: `L4777-L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4777-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4777-L4778) · [Before (L9237-L9244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9237-L9244)

```diff
- .CodeEditorDirectorySyncPrompt .CodeEditorDirectorySyncOptions {
-   align-items: stretch;
-   display: flex;
-   flex-direction: row;
-   flex-wrap: nowrap;
-   gap: 5rem;
-   justify-content: center;
-   width: 100%
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs.BedwarsShopTabsNamed .BedwarsShopTab .svg-inline--fa {
+   font-size: calc(var(--bwTab)*.36)
```

#### 768. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9247` → after: `L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4781) · [Before (L9247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9247)

```diff
- .CodeEditorDirectorySyncPrompt .CodeEditorDirectorySyncOption {
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab {
```

#### 769. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9252-L9254` → after: `L4788-L4793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4788-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4788-L4793) · [Before (L9252-L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9252-L9254)

```diff
-   gap: .6rem;
-   min-width: 0;
-   text-align: center
+   gap: .15em;
+   height: var(--bwTab);
+   justify-content: center;
+   min-width: var(--bwTab);
+   padding: 0 .5em;
+   position: relative
```

#### 770. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9257-L9258` → after: `L4796-L4798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4796-L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4796-L4798) · [Before (L9257-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9257-L9258)

```diff
- .CodeEditorDirectorySyncPrompt .CodeEditorDirectorySyncOption .CodeEditorButton .ButtonBody {
-   padding: 1rem
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab .svg-inline--fa {
+   font-size: calc(var(--bwTab)*.45);
+   width: auto
```

#### 771. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9261-L9264` → after: `L4801-L4803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4801-L4803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4801-L4803) · [Before (L9261-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9261-L9264)

```diff
- .CodeEditorDirectorySyncPrompt .CodeEditorDirectorySyncOption .CodeEditorDirectorySyncOptionDescription {
-   text-wrap: balance;
-   font-size: .85rem;
-   opacity: .85
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab .Dot {
+   height: max(.55em, 8px);
+   width: max(.55em, 8px)
```

#### 772. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9267-L9269` → after: `L4806-L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4806-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4806-L4810) · [Before (L9267-L9269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9267-L9269)

```diff
- .cm-tooltip:has(>.CodeSelectionActions) {
-   background: none;
-   border: none
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab .BedwarsShopTabName {
+   font-size: max(.7em, 11px);
+   font-weight: 800;
+   line-height: 1;
+   white-space: nowrap
```

#### 773. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9272-L9277` → after: `L4813-L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4813-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4813-L4816) · [Before (L9272-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9272-L9277)

```diff
- .CodeSelectionActions {
-   background-color: #1f2333;
-   box-shadow: 0 .15rem .5rem rgba(0, 0, 0, .45);
-   display: flex;
-   gap: .25rem;
-   padding: .2rem
+ @media(hover:hover) {
+   .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab:hover {
+     --boxBackground: #425595
+   }
```

#### 774. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9280-L9287` → after: `L4819-L4820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4819-L4820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4819-L4820) · [Before (L9280-L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9280-L9287)

```diff
- .CodeSelectionActions button {
-   background-color: #3a4160;
-   border: none;
-   color: #fff;
-   cursor: pointer;
-   font-size: .85rem;
-   padding: .3rem .6rem;
-   white-space: nowrap
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab.pad-focused {
+   --boxBackground: #425595
```

#### 775. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9290-L9291` → after: `L4823-L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4823-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4823-L4826) · [Before (L9290-L9291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9290-L9291)

```diff
- .CodeSelectionActions button:hover {
-   background-color: #4f5a85
+ @media(hover:none) {
+   .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab:active {
+     --boxBackground: #425595
+   }
```

#### 776. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9294-L9296` → after: `L4829-L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4829-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4829-L4831) · [Before (L9294-L9296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9294-L9296)

```diff
- .CodeEditorLight .CodeSelectionActions {
-   background-color: #dde2ec;
-   box-shadow: 0 .15rem .5rem rgba(34, 40, 59, .2)
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab.BedwarsShopTabSelected {
+   --boxBackground: #ffb914;
+   color: #171d33
```

#### 777. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9299-L9301` → after: `L4834-L4837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4834-L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4834-L4837) · [Before (L9299-L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9299-L9301)

```diff
- .CodeEditorLight .CodeSelectionActions button {
-   background-color: #fafafa;
-   color: #383a42
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopTabs .BedwarsShopTab:disabled {
+   --boxBackground: #171d33;
+   color: #949494;
+   cursor: default
```

#### 778. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9304-L9305` → after: `L4840-L4845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4840-L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4840-L4845) · [Before (L9304-L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9304-L9305)

```diff
- .CodeEditorLight .CodeSelectionActions button:hover {
-   background-color: #d3dbef
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopWallet {
+   display: flex;
+   flex-wrap: wrap;
+   gap: var(--bwGap);
+   justify-content: flex-end;
+   margin-left: auto
```

#### 779. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9308-L9311` → after: `L4848-L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4848-L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4848-L4850) · [Before (L9308-L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9308-L9311)

```diff
- .CodeEditorFileTree {
-   background-color: #21252b;
-   border-right: 1px solid #22283b;
-   color: #fff;
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopWallet .BedwarsShopChip {
+   align-items: center;
+   box-sizing: border-box;
```

#### 780. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9313-L9317` → after: `L4852-L4857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4852-L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4852-L4857) · [Before (L9313-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9313-L9317)

```diff
-   flex-direction: column;
-   max-width: 18rem;
-   min-height: 0;
-   min-width: 10rem;
-   width: 12rem
+   font-size: 1.05em;
+   gap: .3em;
+   height: max(2.2em, 28px);
+   isolation: isolate;
+   padding: 0 .5em;
+   position: relative
```

#### 781. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9320` → after: `L4860-L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4860-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4860-L4864) · [Before (L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9320)

```diff
- .CodeEditorFileTree .FileTreeHeader {
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopWallet .BedwarsShopChip.BedwarsShopChipEmpty b {
+   color: #949494
+ }
+ 
+ .BedwarsShopHost .BedwarsShop .BedwarsShopHead .BedwarsShopWallet .BedwarsShopChip .BedwarsShopChipIcon {
```

#### 782. `bundles/bloxd.io/chunks/css/138.css` (Changed code · before: `L9324-L9327` → after: `L4867-L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3aR4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-77522f2603dedb6deb354a726cdf3e2cb31ebc689f1529fb07c9117fbeb1ea3a) · [After (L4867-L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/css/138.css#L4867-L4870) · [Before (L9324-L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/css/138.css#L9324-L9327)

```diff
-   font-size: .85rem;
-   font-weight: 600;
-   justify-content: space-between;
-   padding: .5rem .75rem
+   flex-shrink: 0;
+   height: 1.4em;
+   justify-content: center;
+   width: 1.4em
```
