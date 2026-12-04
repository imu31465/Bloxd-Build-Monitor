# Changed — Bundle Modifications Report (Part 001 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `1 / 150` (**425** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/100.css` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/css/100.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50ea)

#### 1. `bundles/preprod.bloxd.io/chunks/css/100.css` (Changed code · before: `L4981` → after: `L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50eaR4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50ea) · [After (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/100.css#L4981) · [Before (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/100.css#L4981)

```diff
-   --bwRight: calc(var(--bwCloseW) + max(1rem, 14px) + var(--notchRight));
+   --bwRight: calc(var(--bwCloseW) + max(1rem, 14px));
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/100.css` (Changed code · before: `L4983` → after: `L4983-L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50eaR4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50ea) · [After (L4983-L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/100.css#L4983-L4985) · [Before (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/100.css#L4983)

```diff
-   --bwTileW: max(64px, min(var(--bwTileCap), (100cqw - var(--bwLeft) - var(--bwRight) - 2 * var(--bwPad) - var(--bwBarSpace) - (var(--bwCols) + 1) * var(--bwGap) - 4px)/var(--bwCols)));
+   --bwChromeW: calc(var(--bwPad)*2 + var(--bwBarSpace) + (var(--bwCols) + 1)*var(--bwGap) + 4px);
+   --bwTileW: max(64px, min(var(--bwTileCap), (100cqw - var(--bwLeft) - var(--bwRight) - var(--bwChromeW))/var(--bwCols)));
+   --bwPanelW: calc(var(--bwCols)*var(--bwTileW) + var(--bwChromeW));
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/100.css` (Changed code · before: `L4995` → after: `L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50eaR4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50ea) · [After (L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/100.css#L4997) · [Before (L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/100.css#L4995)

```diff
-   margin: var(--bwTop) auto 0;
+   margin: var(--bwTop) 0 0 clamp(var(--bwLeft), (100cqw + var(--notchLeft) - var(--bwPanelW))/2, 100cqw - var(--bwPanelW) - var(--bwRight));
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/100.css` (Changed code · before: `L5004-L5006` → after: `L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50eaR5006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50ea) · [After (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/100.css#L5006) · [Before (L5004-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/100.css#L5004-L5006)

```diff
-     --bwLeft: calc(var(--bwMargin) + var(--notchLeft));
-     margin-left: var(--bwLeft);
-     margin-right: var(--bwRight)
+     --bwLeft: calc(var(--bwMargin) + var(--notchLeft))
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/100.css` (Changed code · before: `L5020` → after: `L5020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50eaR5020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-ba3757911bd05cca5eeb9ee294e4004dbe62536b8f6f395626330c02697a50ea) · [After (L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/100.css#L5020) · [Before (L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/100.css#L5020)

```diff
-     --bwRight: calc(var(--bwMargin) + var(--notchRight))
+     --bwRight: var(--bwMargin)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/244.css` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/css/244.css` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8)

#### 1. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L485` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L486-L487) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L485)

```diff
- .GreenvilleGoldPurse:has(+.GreenvilleNavRoom:not(.Hidden)) {
+ .GreenvilleNavRoom:not(.Hidden)+.GreenvilleGoldPurse {
+   margin-top: calc(-.75rem - 1px);
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L487` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L489-L490) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L487)

```diff
-   width: var(--greenville-map-width, 100%)
+   width: var(--greenville-map-width, 100%);
+   z-index: 1
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L513` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L535) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L513)

```diff
-     padding: 5px 10px
+     padding: 4px 8px
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L521-L522` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L543-L544) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L521-L522)

```diff
-     height: max(3.3rem, 24px);
-     width: max(3.3rem, 24px)
+     height: clamp(20px, 2.2rem, 24px);
+     width: clamp(20px, 2.2rem, 24px)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L526` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L548) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L526)

```diff
-     font-size: max(2.85rem, 22px)
+     font-size: clamp(16px, 1.9rem, 20px)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L2880-L2886` → after: `L3021-L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L3021-L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L3021-L3022) · [Before (L2880-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L2880-L2886)

```diff
-   left: 50%;
-   pointer-events: none;
-   position: fixed;
-   top: 25vh;
-   top: 25dvh;
-   translate: -50% -50%;
-   z-index: 1
+   order: -1;
+   position: relative
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L2906` → after: `L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L3047) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L2906)

```diff
-   top: 100%;
+   top: max(3.5rem, 32px);
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L3932` → after: `L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4093) · [Before (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L3932)

```diff
-     font-size: max(1.4rem, 12px);
+     font-size: max(1.2rem, 11px);
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L3940` → after: `L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4101) · [Before (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L3940)

```diff
-     font-size: max(.65em, 10px)
+     font-size: max(.65em, 9px)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L3944` → after: `L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4105) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L3944)

```diff
-     font-size: max(2.1rem, 18px);
+     font-size: max(1.6rem, 15px);
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L3947` → after: `L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4108) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L3947)

```diff
-     padding: 4px 12px
+     padding: 4px 10px
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L3960` → after: `L4121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4121) · [Before (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L3960)

```diff
-   top: max(var(--hud-safe-top, var(--notchTop)), .5rem);
+   top: max(var(--hud-safe-top, var(--notchTop)), .5rem, var(--greenville-top-clearance, 0px));
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L3963` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4124) · [Before (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L3963)

```diff
-   z-index: 1
+   z-index: 2
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4405` → after: `L4576-L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4576-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4576-L4589) · [Before (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4405)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardHead {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard:not(.Wide) {
+   max-width: none;
+   order: -4;
+   width: calc(100vw - 1.5rem - var(--notchLeft) - var(--hud-safe-right, var(--notchRight)))
+ }
+ 
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain {
+   display: flex;
+   flex-direction: column;
+   gap: .6rem;
+   min-width: 0
+ }
+ 
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardHead {
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4411` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4595) · [Before (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4411)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardHead .GreenvilleTutorialCardToggle {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardHead .GreenvilleTutorialCardToggle {
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4433` → after: `L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4617) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4433)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardHead .GreenvilleTutorialCardLine {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardHead .GreenvilleTutorialCardLine {
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4440` → after: `L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4624) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4440)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardHead .GreenvilleTutorialCardCount {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardHead .GreenvilleTutorialCardCount {
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4448` → after: `L4632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4632) · [Before (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4448)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardHead .GreenvilleTutorialCardChevron {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardHead .GreenvilleTutorialCardChevron {
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4453` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4637) · [Before (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4453)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardBar {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardBar {
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4458` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4642) · [Before (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4458)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardBar span {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardBar span {
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4465` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4649) · [Before (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4465)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardJobs {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardJobs {
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4474` → after: `L4658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4658) · [Before (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4474)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardJobs .GreenvilleTutorialCardJob {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardJobs .GreenvilleTutorialCardJob {
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4480` → after: `L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4664) · [Before (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4480)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardJobs .GreenvilleTutorialCardJob .GreenvilleTutorialCardJobIcon {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardJobs .GreenvilleTutorialCardJob .GreenvilleTutorialCardJobIcon {
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4487` → after: `L4671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4671) · [Before (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4487)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardJobs .GreenvilleTutorialCardJob .GreenvilleTutorialCardJobName {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardJobs .GreenvilleTutorialCardJob .GreenvilleTutorialCardJobName {
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4493` → after: `L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4677) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4493)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardJobs .GreenvilleTutorialCardJob .GreenvilleTutorialCardGo {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardMain .GreenvilleTutorialCardJobs .GreenvilleTutorialCardJob .GreenvilleTutorialCardGo {
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4519` → after: `L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4703) · [Before (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4519)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardGo .GreenvilleTutorialCardKey {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard .GreenvilleTutorialCardKey {
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/244.css` (Changed code · before: `L4525` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8R4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-c0fac871bb24f7b284b2bd95f3956a59fd796872fad9c806d4322f2e0acaced8) · [After (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/244.css#L4709) · [Before (L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/244.css#L4525)

```diff
- .GreenvilleTrackerCard.GreenvilleTutorialCard.Compact .GreenvilleTutorialCardHead .GreenvilleTutorialCardLine {
+ .GreenvilleTrackerCard.GreenvilleTutorialCard.Compact .GreenvilleTutorialCardMain .GreenvilleTutorialCardHead .GreenvilleTutorialCardLine {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/338.css` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/css/338.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/338.css` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/338.css#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/338.css#L1)

```diff
- .AchievementCabinetView {
+ .BloxdInformation {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/338.css` (Changed code · before: `L5-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/338.css#L4) · [Before (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/338.css#L5-L7)

```diff
-   gap: .8rem;
-   min-height: 0;
-   position: relative
+   gap: 2rem
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/338.css` (Changed code · before: `L10` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/338.css#L7) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/338.css#L10)

```diff
- .AchievementCabinetView .AchievementCabinetPanes {
+ .BloxdInformation .BloxdInformationSectionList {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/338.css` (Changed code · before: `L12-L14` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/338.css#L9-L11) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/338.css#L12-L14)

```diff
-   flex: 1 1;
-   gap: 1.2rem;
-   min-height: 0
+   flex-wrap: wrap;
+   gap: .5rem;
+   width: 100%
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/338.css` (Changed code · before: `L17-L22` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/338.css#L14-L21) · [Before (L17-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/338.css#L17-L22)

```diff
- .AchievementCabinetView .AchievementCabinetShelves,
- .AchievementCabinetView .AchievementCabinetShelvesColumn {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   min-height: 0
+ .BloxdInformation .BloxdInformationContentWrapper {
+   text-align: justify;
+   text-justify: inter-word;
+   user-select: text;
+   -moz-user-select: text;
+   -webkit-user-select: text;
+   -ms-user-select: text;
+   white-space: pre-line
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/338.css` (Changed code · before: `L25-L27` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/338.css#L24-L28) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/338.css#L25-L27)

```diff
- .AchievementCabinetView .AchievementCabinetShelvesColumn {
-   flex: 1 1 auto;
-   min-width: 0
+ .BloxdInformation .BloxdInformationText {
+   border-top: 1px solid #a4a4a4;
+   color: #a4a4a4;
+   font-size: 1rem;
+   padding-top: 1rem
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/338.css` (Changed code · before: `L30-L36` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/338.css#L31-L33) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/338.css#L30-L36)

```diff
- .AchievementCabinetView .AchievementCabinetShelves {
-   flex: 1 1;
-   overflow-anchor: none;
-   overflow-y: auto;
-   padding-right: .4rem;
-   scrollbar-color: #3c4b68 #22283b;
-   scrollbar-width: thin
+ .BloxdInformation .BloxdInformationHeader {
+   font-size: 3rem;
+   padding-bottom: 1rem
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/338.css` (Changed code · before: `L39-L1075` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-d279705de02e0de79b4a5b063adc4eb08c7fd7a179189fa5659f72685512ea0f) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/338.css#L36) · [Before (L39-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/338.css#L39-L1075)

```diff
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
- }
- 
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar-track {
-   background-color: #22283b
- }
- 
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
- }
- 
- .AchievementCabinetView .AchievementCabinetSheetSpace {
-   display: none
- ... (1021 more removed lines; see GitHub link above)
+ .BloxdInformation .PrivacyPolicyLink {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/654.css` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/css/654.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1d)

#### 1. `bundles/preprod.bloxd.io/chunks/css/654.css` (Changed code · before: `L1-L102` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1dR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1d) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/654.css#L1-L2) · [Before (L1-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/654.css#L1-L102)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- 
-   to {
-     transform: translateX(88.88889%)
-   }
- }
- 
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
- }
- 
- ... (86 more removed lines; see GitHub link above)
+ .PromptGenericPopup.SeasonPassRewardsCreditedPopup {
+   align-items: center;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/654.css` (Changed code · before: `L105-L224` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1dR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1d) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/654.css#L5) · [Before (L105-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/654.css#L105-L224)

```diff
-   min-height: 0;
-   user-select: text;
-   -moz-user-select: text;
-   -webkit-user-select: text;
-   -ms-user-select: text
- }
- 
- .DocsPanel .DocsPanelHeader {
-   align-items: center;
-   background-color: #181825;
-   border-bottom: 1px solid #313244;
-   box-sizing: border-box;
-   display: flex;
-   gap: .6rem;
-   min-height: var(--panelHeaderHeight);
-   padding: .6rem .8rem;
- ... (104 more removed lines; see GitHub link above)
+   max-width: min(90vw, 30rem);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/654.css` (Changed code · before: `L228-L242` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1d) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/654.css#L9-L10) · [Before (L228-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/654.css#L228-L242)

```diff
- .DocsPanel .DocsSidebar .DocsNavList .DocsNavItem.SearchResult .SearchResultSnippet {
-   color: #6c7086;
-   font-size: .75rem;
-   margin-top: .2rem;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
- 
- .DocsPanel .DocsSidebar .DocsNavList .DocsNavItem.SearchResult .SearchResultSnippet .DocsHighlight {
-   background-color: transparent;
-   color: #f9e2af
- }
- 
- .DocsPanel .DocsSidebar .DocsSidebarButtonContainer {
+ .PromptGenericPopup.SeasonPassRewardsCreditedPopup .SeasonPassRewardsCreditedList {
+   color: #fcd373;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/654.css` (Changed code · before: `L361-L388` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-209a59c5fb5030aa7880def1c430cd36c72dbde798b0ba40887adc96cadfee1d) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/654.css#L14-L17) · [Before (L361-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/654.css#L361-L388)

```diff
-   font-weight: 700;
-   margin: 1.25rem 0 .5rem;
-   padding-bottom: .3rem
- }
- 
- .DocsPanel .DocsContent .DocsH3 {
-   color: #a6e3a1;
-   font-size: 1.1rem;
-   font-weight: 700;
-   margin: 1rem 0 .4rem
- }
- 
- .DocsPanel .DocsContent .DocsH4 {
-   color: #f9e2af;
-   font-size: 1rem;
-   font-weight: 700;
- ... (12 more removed lines; see GitHub link above)
+   font-weight: 800;
+   gap: .3rem;
+   list-style: none;
+   margin: .75rem 0 0;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/747.css` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/css/747.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-bd38cd49ed039bb2f4a7c4942ea5d24228a20e665b00dad441f855b58351ad93)

#### 1. `bundles/preprod.bloxd.io/chunks/css/747.css` (Changed code · before: `L1-L3` → after: `L1-L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-bd38cd49ed039bb2f4a7c4942ea5d24228a20e665b00dad441f855b58351ad93R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-bd38cd49ed039bb2f4a7c4942ea5d24228a20e665b00dad441f855b58351ad93) · [After (L1-L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/747.css#L1-L4) · [Before (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/747.css#L1-L3)

```diff
- .WorldCodeAiExternalLink {
-   text-decoration: underline;
-   white-space: nowrap
+ .CustomTexturePackDownloaderLogoLoaderContainer {
+   align-items: center;
+   display: flex;
+   justify-content: center
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/748.css` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/css/748.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a8cd08248186447b68b0eb97c49c38a8f1a6af90837fa9d07c59dc970bd475b6)

#### 1. `bundles/preprod.bloxd.io/chunks/css/748.css` (Changed code · before: `L1-L3` → after: `L1-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a8cd08248186447b68b0eb97c49c38a8f1a6af90837fa9d07c59dc970bd475b6R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a8cd08248186447b68b0eb97c49c38a8f1a6af90837fa9d07c59dc970bd475b6) · [After (L1-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/748.css#L1-L80) · [Before (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/748.css#L1-L3)

```diff
- .CustomTexturePackDownloaderLogoLoaderContainer {
-   align-items: center;
-   display: flex;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+   display: flex;
+   flex-direction: column;
+   max-height: 90vh;
+   max-height: 90dvh;
+   overflow: hidden;
+   position: relative
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
+ }
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/748.css` (Changed code · before: `L7-L19` → after: `L84-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a8cd08248186447b68b0eb97c49c38a8f1a6af90837fa9d07c59dc970bd475b6R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-a8cd08248186447b68b0eb97c49c38a8f1a6af90837fa9d07c59dc970bd475b6) · [After (L84-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/css/748.css#L84-L512) · [Before (L7-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/css/748.css#L7-L19)

```diff
- .CustomTexturePackDownloaderLogoLoaderContainer .LogoLoader {
-   font-size: 10rem
- }
- 
- .CustomTexturePackDownloaderSubtitleText .CustomTexturePackDownloaderWarningText {
-   color: #fcd373;
-   padding-top: 1rem
- }
- 
- .CustomTexturePackDownloaderSubtitleText .CustomTexturePackDownloaderSecondaryText {
-   color: #a4a4a4;
-   padding-top: 1rem
- }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
+   font-size: 3rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyTitleContainer {
+   align-items: center;
+   display: flex;
+   flex: none;
+   margin-right: 5rem;
+   padding-bottom: 1.5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyTitleContainer .CreateCustomLobbyTitle {
+   font-size: 3rem;
+   font-weight: 700;
+   text-align: left
+ ... (413 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/100.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/preprod.bloxd.io/chunks/js/100.js` (1332 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L4)

```diff
-   36808: (ss, ds, xs) => {
+   36591: (FF, cF, IF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L6-L7)

```diff
-       e: () => Ks,
-       f: () => Es,
+       d: () => kF,
+       g: () => oF,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L9)

```diff
-       k: () => Ns
+       m: () => GF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L11-L16` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L11-L16) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L11-L16)

```diff
-     var fs = xs(4020),
-       Bs = xs(4024),
-       Gs = xs(1646),
-       Ys = xs(1418),
-       Xs = xs(1331),
-       rs = xs(1518);
+     var KF = IF(3950),
+       sF = IF(3957),
+       AF = IF(1600),
+       uF = IF(1393),
+       iF = IF(1316),
+       bF = IF(1490);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L26)

```diff
-       return null !== ss && !(0, fs.h)(Bs.d, ds, xs, ss.collected, ss.ownedPacks)
+       return null !== FF && !(0, KF.e)(sF.b, cF, IF, FF.collected, FF.ownedPacks)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L53)

```diff
-       } = (0, Ys.I)(), {
+       } = (0, uF.F)(), {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L55-L56)

```diff
-       } = (0, Xs.d)(), Es = null !== (ds = Bs.dailyDrop) && void 0 !== ds && ds.hidden ? fs("dailyDrop:lockedFromHidden") : fs("dailyDrop:lockedFrom");
-       return (0, rs.jsx)(Gs.e, {
+       } = (0, iF.e)(), oF = null !== (cF = sF.dailyDrop) && void 0 !== cF && cF.hidden ? KF("dailyDrop:lockedFromHidden") : KF("dailyDrop:lockedFrom");
+       return (0, bF.jsx)(AF.h, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L64)

```diff
-   36504: (ss, ds, xs) => {
+   36281: (FF, cF, IF) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L68-L70` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L68-L70) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L68-L70)

```diff
-     var fs = xs(66),
-       Bs = xs(88),
-       Gs = xs(1311),
+     var KF = IF(83),
+       sF = IF(103),
+       AF = IF(1294),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L72-L77` → after: `L72-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L72-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L72-L77) · [Before (L72-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L72-L77)

```diff
-       Xs = xs(1676),
-       rs = xs(1418),
-       Es = xs(2570),
-       qs = xs(1774),
-       Ns = xs(1325),
-       Ks = xs(1518);
+       iF = IF(1625),
+       bF = IF(1393),
+       oF = IF(2508),
+       rF = IF(1714),
+       GF = IF(1307),
+       kF = IF(1490);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L95)

```diff
-       } = (0, rs.I)(), is = (0, Ns.i)(), Os = [];
+       } = (0, bF.F)(), JF = (0, GF.k)(), SF = [];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L100)

```diff
-         if (ss && ss.title === (null !== (ps = Ys.section) && void 0 !== ps ? ps : null)) ss.items.push(Ys);
+         if (FF && FF.title === (null !== (VF = uF.section) && void 0 !== VF ? VF : null)) FF.items.push(uF);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L102)

```diff
-           title: null !== (us = Ys.section) && void 0 !== us ? us : null,
+           title: null !== (tF = uF.section) && void 0 !== tF ? tF : null,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L132)

```diff
-                   children: null !== (ds = ss.iconElement) && void 0 !== ds ? ds : (0, Ks.jsx)(Xs.e, {
+                   children: null !== (cF = FF.iconElement) && void 0 !== cF ? cF : (0, kF.jsx)(iF.b, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L137)

```diff
-                 }), ss.redDot && (0, Ks.jsx)(Es.e, {
+                 }), FF.redDot && (0, kF.jsx)(oF.d, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L143)

```diff
-           }, null !== (xs = ss.title) && void 0 !== xs ? xs : ds)
+           }, null !== (IF = FF.title) && void 0 !== IF ? IF : cF)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L145)

```diff
-           ...(0, qs.ib)(),
+           ...(0, rF.Y)(),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L153)

```diff
-             children: (0, Ks.jsx)(Xs.e, {
+             children: (0, kF.jsx)(iF.b, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L158)

```diff
-           }), !gs && (0, Ks.jsx)(Xs.e, {
+           }), !RF && (0, kF.jsx)(iF.b, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L165)

```diff
-     var Vs = xs(5980);
+     var zF = IF(5901);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L201)

```diff
-           children: (0, Ks.jsx)(Xs.e, {
+           children: (0, kF.jsx)(iF.b, {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L207-L219` → after: `L207-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L207-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L207-L219) · [Before (L207-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L207-L219)

```diff
-     var is = xs(3426),
-       Os = xs(1331),
-       ps = xs(3847),
-       us = xs(4986),
-       gs = xs(117),
-       es = xs(2367),
-       Rs = xs(3683),
-       Ss = xs(3689),
-       bs = xs(2030),
-       Ws = xs(1787),
-       cs = xs(6799),
-       Hs = xs(16),
-       vs = xs(36508);
+     var JF = IF(3361),
+       SF = IF(1316),
+       VF = IF(3761),
+       tF = IF(4905),
+       RF = IF(120),
+       pF = IF(2300),
+       fF = IF(3621),
+       MF = IF(3623),
+       eF = IF(1955),
+       DF = IF(1722),
+       LF = IF(6714),
+       CF = IF(26),
+       xF = IF(36289);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L227)

```diff
-       } = (0, Hs.o)(["clientEscMenuOptions"]), [Bs, Gs] = (0, fs.useState)(!1), [Ys, Xs] = (0, fs.useState)(!1), [rs, Es] = (0, fs.useState)(6400), [Ns, ws] = (0, fs.useState)(3600), [Ls, Vs] = (0, fs.useState)(!1), [Fs, is] = (0, fs.useState)(!1);
+       } = (0, CF.n)(["clientEscMenuOptions"]), [sF, AF] = (0, KF.useState)(!1), [uF, iF] = (0, KF.useState)(!1), [bF, oF] = (0, KF.useState)(6400), [GF, QF] = (0, KF.useState)(3600), [YF, zF] = (0, KF.useState)(!1), [BF, JF] = (0, KF.useState)(!1);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L230)

```diff
-         const ds = "screenshot" === ss ? Xs : Gs;
+         const cF = "screenshot" === FF ? iF : AF;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L245)

```diff
-         children: [(0, Ks.jsx)(cs.e, {
+         children: [(0, kF.jsx)(LF.c, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L251) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L251)

```diff
-             }), ds((() => cs.o))
+             }), cF((() => LF.i))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L254)

```diff
-         }), vs.devTools.supports("ambientLight") && (0, Ks.jsx)(cs.l, {
+         }), xF.devTools.supports("ambientLight") && (0, kF.jsx)(LF.h, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L270)

```diff
-         }), vs.devTools.supports("weaponRaycasts") && (0, Ks.jsx)(cs.e, {
+         }), xF.devTools.supports("weaponRaycasts") && (0, kF.jsx)(LF.c, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L283)

```diff
-             children: [(0, Ks.jsx)(cs.e, {
+             children: [(0, kF.jsx)(LF.c, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L290)

```diff
-             }), (0, Ks.jsx)(cs.e, {
+             }), (0, kF.jsx)(LF.c, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L302)

```diff
-               }), (0, Ks.jsx)(bs.e, {
+               }), (0, kF.jsx)(eF.b, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L313)

```diff
-               }), (0, Ks.jsx)(bs.e, {
+               }), (0, kF.jsx)(eF.b, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L330)

```diff
-                 children: [Ys && (0, Ks.jsx)(Ws.d, {}), "Download Screenshot"]
+                 children: [uF && (0, kF.jsx)(DF.b, {}), "Download Screenshot"]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L336)

```diff
-                 children: [Bs && (0, Ks.jsx)(Ws.d, {}), "Download GLB"]
+                 children: [sF && (0, kF.jsx)(DF.b, {}), "Download GLB"]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L346-L362` → after: `L346-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L346-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L346-L362) · [Before (L346-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L346-L362)

```diff
-     var Ts = xs(10969),
-       ys = xs(803),
-       Zs = xs(1339),
-       Cs = xs(6107),
-       As = xs(36519),
-       zs = xs(4759),
-       as = xs(4907),
-       ls = xs(1852),
-       os = xs(1495),
-       ms = xs(771),
-       Is = xs(2527),
-       Qs = xs(2657),
-       ks = xs(1831),
-       Ps = xs(456),
-       ns = xs(705),
-       Ms = xs(3698),
- ... (1 more removed lines; see GitHub link above)
+     var qF = IF(10926),
+       PF = IF(810),
+       TF = IF(1322),
+       dF = IF(6019),
+       XF = IF(36305),
+       yF = IF(4711),
+       lF = IF(4826),
+       HF = IF(1775),
+       OF = IF(1467),
+       UF = IF(769),
+       hF = IF(2470),
+       mF = IF(2574),
+       nF = IF(1756),
+       ZF = IF(450),
+       jF = IF(709),
+       NF = IF(3629),
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L373)

```diff
-       } = (0, rs.I)(), Gs = new Date(ds).toLocaleDateString((0, rs.q)(Bs.code, hs), {
+       } = (0, bF.F)(), AF = new Date(cF).toLocaleDateString((0, bF.n)(sF.code, EF), {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L385-L389` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L385-L389) · [Before (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L385-L389)

```diff
-     var sj = xs(724),
-       jj = xs(4940),
-       dj = xs(1636),
-       xj = xs(4095),
-       fj = xs(4935);
+     var WF = IF(727),
+       vF = IF(4847),
+       Fc = IF(1590),
+       cc = IF(4029),
+       Ic = IF(4844);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L397)

```diff
-       } = (0, rs.I)(), fs = (0, fj.g)(ds, "store:retiredRankRefundText");
+       } = (0, bF.F)(), KF = (0, Ic.g)(cF, "store:retiredRankRefundText");
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L416-L417` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L416-L417) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L416-L417)

```diff
-       const fs = ds instanceof sj.e ? ds.errorMessageForUser : null;
-       null === fs && console.error(`Retired rank refund: ${ss} failed:`, ds), Bj(null !== fs && void 0 !== fs ? fs : xs)
+       const KF = cF instanceof WF.d ? cF.errorMessageForUser : null;
+       null === KF && console.error(`Retired rank refund: ${FF} failed:`, cF), sc(null !== KF && void 0 !== KF ? KF : IF)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L426-L427` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L426-L427) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L426-L427)

```diff
-       } = (0, rs.I)(), [Bs, Gs] = (0, fs.useState)(!1);
-       return (0, Ks.jsx)(qs.g, {
+       } = (0, bF.F)(), [sF, AF] = (0, KF.useState)(!1);
+       return (0, kF.jsx)(rF.h, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L437)

```diff
-               ss = await (0, jj.j)()
+               FF = await (0, vF.i)()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L466-L471` → after: `L466-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L466-L471) · [Before (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L466-L471)

```diff
-     var Xj = xs(4943),
-       rj = xs(2452),
-       Ej = xs(4310),
-       qj = xs(2464),
-       Nj = xs(1176),
-       Kj = xs(4304);
+     var ic = IF(4849),
+       bc = IF(2387),
+       oc = IF(4259),
+       rc = IF(2402),
+       Gc = IF(1180),
+       kc = IF(4252);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L479)

```diff
-       return null !== ds && void 0 !== ds ? ds : Ej.q[ss]
+       return null !== cF && void 0 !== cF ? cF : oc.i[FF]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L487)

```diff
-       if (!(0, Ej.i)(xs)) return null;
+       if (!(0, oc.d)(IF)) return null;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L490)

```diff
-         url: xs === ds || !(0, qj.b)(ds) ? Lj(xs, fs) : null
+         url: IF === cF || !(0, rc.d)(cF) ? Yc(IF, KF) : null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L503` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L503) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L503)

```diff
-             of Object.values(ss.subscriptions)) !(0, Ej.i)(xs) || (0, Ej.m)(fs) || "willNotRenew" === Bs || ds.has(xs) || ds.set(xs, Lj(xs, Gs));
+             of Object.values(FF.subscriptions)) !(0, oc.d)(IF) || (0, oc.f)(KF) || "willNotRenew" === sF || cF.has(IF) || cF.set(IF, Yc(IF, AF));
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L511)

```diff
-         }(await (0, Nj.j)((0, Kj.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
+         }(await (0, Gc.i)((0, kc.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L516-L521` → after: `L516-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L516-L521) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L516-L521)

```diff
-     var ij = xs(4297),
-       Oj = xs(139),
-       pj = xs(2643),
-       uj = xs(1963),
-       gj = xs(1477),
-       ej = xs(4789);
+     var Jc = IF(4247),
+       Sc = IF(147),
+       Vc = IF(2564),
+       tc = IF(1910),
+       Rc = IF(1442),
+       pc = IF(4737);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L524-L526` → after: `L524-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L524-L526) · [Before (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L524-L526)

```diff
-       const fs = ns.k[(0, ns.i)(ns.k, ds)],
-         Bs = void 0 === fs ? void 0 : (0, Oj.b)(ss.entitlements, fs.entitlementId);
-       return void 0 === Bs || null === Bs.expiresAt || (0, Ej.e)(Bs) <= xs ? null : Bs.willRenew && null === Bs.billingIssueDetectedAt ? {
+       const KF = jF.m[(0, jF.i)(jF.m, cF)],
+         sF = void 0 === KF ? void 0 : (0, Sc.d)(FF.entitlements, KF.entitlementId);
+       return void 0 === sF || null === sF.expiresAt || (0, oc.c)(sF) <= IF ? null : sF.willRenew && null === sF.billingIssueDetectedAt ? {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L531)

```diff
-         at: (0, Ej.e)(Bs)
+         at: (0, oc.c)(sF)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L534)

```diff
-     var Sj = xs(4773);
+     var Mc = IF(4724);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L542)

```diff
-       (0, pj.h)({
+       (0, Vc.f)({
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L551-L552` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L551-L552) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L551-L552)

```diff
-         } = await (0, Kj.getBillingClient)().getOfferings((0, Ms.k)(ns.c.id).placementId);
-         return null !== (ss = null === ds || void 0 === ds ? void 0 : ds.packages.find(Sj.isPricedPackage)) && void 0 !== ss ? ss : null
+         } = await (0, kc.getBillingClient)().getOfferings((0, NF.r)(jF.f.id).placementId);
+         return null !== (FF = null === cF || void 0 === cF ? void 0 : cF.packages.find(Mc.isPricedPackage)) && void 0 !== FF ? FF : null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L561)

```diff
-       } = (0, Os.d)(), {
+       } = (0, SF.e)(), {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L563)

```diff
-       } = ds, Bs = (0, rj.usePurchasesAllowed)(), Gs = (0, Ps.dd)(xs), Ys = ss && Bs && (Gs || ds.ranksMayChange), [Xs, rs] = (0, fs.useState)(null), [Es, qs] = (0, fs.useState)(!1), [Ns, Ks] = (0, fs.useState)(!1), [ws, Ls] = (0, fs.useState)(null);
+       } = cF, sF = (0, bc.usePurchasesAllowed)(), AF = (0, ZF.Rc)(IF), uF = FF && sF && (AF || cF.ranksMayChange), [iF, bF] = (0, KF.useState)(null), [oF, rF] = (0, KF.useState)(!1), [GF, kF] = (0, KF.useState)(!1), [QF, YF] = (0, KF.useState)(null);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L580)

```diff
-         const fs = uj.b.addRefetchListener("billing", xs);
+         const KF = tc.e.addRefetchListener("billing", IF);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L590)

```diff
-         } = ss, Xs = ns.k[(0, ns.i)(ns.k, ds)], rs = void 0 === Xs ? void 0 : (0, Oj.b)(Gs.entitlements, Xs.entitlementId), Es = Rj(Gs, ds, fs);
+         } = FF, iF = jF.m[(0, jF.i)(jF.m, cF)], bF = void 0 === iF ? void 0 : (0, Sc.d)(AF.entitlements, iF.entitlementId), oF = fc(AF, cF, KF);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L594)

```diff
-           return ds.productId === rs.productId && ds.store === rs.store && !(0, Ej.m)(ds.status)
+           return cF.productId === bF.productId && cF.store === bF.store && !(0, oc.f)(cF.status)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L602)

```diff
-           actions: null !== (Bs = (0, Oj.b)(Ys, Ns)) && void 0 !== Bs ? Bs : bj,
+           actions: null !== (sF = (0, Sc.d)(uF, GF)) && void 0 !== sF ? sF : ec,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L604)

```diff
-           pkg: Ls ? xs : null,
+           pkg: YF ? IF : null,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L634)

```diff
-             }), (0, ej.h)()
+             }), (0, pc.d)()
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L656)

```diff
-     var vj = xs(4824);
+     var xc = IF(4772);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L675)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L694)

```diff
-       } = Es, es = is.renews ? "store:renewsOn" : "store:endsOn", Rs = Uj(is.at, (0, rs.q)(Gs.code, es)), Ss = Bs((0, Ms.k)(Es.tierId).nameKey), bs = null !== Os.billingIssueDetectedAt, Ws = null === gs ? null : Bs("store:manageInStore", {
+       } = oF, pF = JF.renews ? "store:renewsOn" : "store:endsOn", fF = ac(JF.at, (0, bF.n)(AF.code, pF)), MF = sF((0, NF.r)(oF.tierId).nameKey), eF = null !== SF.billingIssueDetectedAt, DF = null === RF ? null : sF("store:manageInStore", {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L696)

```diff
-       }), cs = null !== (ds = null === gs || void 0 === gs ? void 0 : gs.url) && void 0 !== ds ? ds : null;
+       }), LF = null !== (cF = null === RF || void 0 === RF ? void 0 : RF.url) && void 0 !== cF ? cF : null;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L710)

```diff
-           children: [(0, Ks.jsx)(Xs.e, {
+           children: [(0, kF.jsx)(iF.b, {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L720)

```diff
-           children: [null !== cs && (0, Ks.jsx)(qs.g, {
+           children: [null !== LF && (0, kF.jsx)(rF.h, {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L725)

```diff
-           }), ps.manage && (0, Ks.jsx)(qs.g, {
+           }), VF.manage && (0, kF.jsx)(rF.h, {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L737)

```diff
-           }), ps.cancel && (0, Ks.jsx)(qs.Q, {
+           }), VF.cancel && (0, kF.jsx)(rF.J, {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L761)

```diff
-               }(Es, Ss, Uj(Os.currentPeriodEnd, (0, rs.q)(Gs.code, "store:cancelKeepsUntil")))))
+               }(oF, MF, ac(SF.currentPeriodEnd, (0, bF.n)(AF.code, "store:cancelKeepsUntil")))))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L771-L772` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L771-L772) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L771-L772)

```diff
-     var yj = xs(3438),
-       Zj = xs(4098);
+     var Pc = IF(3368),
+       Tc = IF(4033);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L778)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L780)

```diff
-       } = (0, Os.d)(), {
+       } = (0, SF.e)(), {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L782)

```diff
-       } = Bs, Ys = (0, rj.usePurchasesAllowed)(), Xs = ss && ((0, Ps.dd)(Gs) || Bs.ranksMayChange) && Ys, {
+       } = sF, uF = (0, bc.usePurchasesAllowed)(), iF = FF && ((0, ZF.Rc)(AF) || sF.ranksMayChange) && uF, {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L785)

```diff
-       } = (0, Zj.j)(ej.e, Xs);
+       } = (0, Tc.k)(pc.b, iF);
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L787-L788` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L787-L788) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L787-L788)

```diff
-           if (Xs) return ej.e.watchAccount(), uj.b.addRefetchListener("billing", ((ss, ds) => {
-             "reconnected" === ss ? ej.e.refreshAfterReconnect(ds) : ej.e.refresh()
+           if (iF) return pc.b.watchAccount(), tc.e.addRefetchListener("billing", ((FF, cF) => {
+             "reconnected" === FF ? pc.b.refreshAfterReconnect(cF) : pc.b.refresh()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L790) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L790)

```diff
-         }), [Xs]), !Xs || !(0, Ps.dd)(Gs) || null === qs || Es !== Bs.whamm) return null;
+         }), [iF]), !iF || !(0, ZF.Rc)(AF) || null === rF || oF !== sF.whamm) return null;
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L794)

```diff
-         ws = (0, rs.e)(xs.code, Ks, Ns.at, {
+         QF = (0, bF.g)(IF.code, kF, GF.at, {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L800-L801` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L800-L801) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L800-L801)

```diff
-         Vs = null !== Ls && (0, Ej.i)(Ls) ? function(ss, ds) {
-           const xs = Object.values(ss.subscriptions).find((ss => ss.store === ds && !(0, Ej.m)(ss.status)));
+         zF = null !== YF && (0, oc.d)(YF) ? function(FF, cF) {
+           const IF = Object.values(FF.subscriptions).find((FF => FF.store === cF && !(0, oc.f)(FF.status)));
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L811-L815` → after: `L811-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L811-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L811-L815) · [Before (L811-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L811-L815)

```diff
-     var Aj = xs(1455),
-       zj = xs(36522),
-       aj = xs(1807),
-       lj = xs(4318),
-       oj = xs(3800);
+     var Xc = IF(1417),
+       yc = IF(36314),
+       lc = IF(1745),
+       Hc = IF(4265),
+       Oc = IF(3719);
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L823)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L826)

```diff
-       } = (0, Zj.j)(lj.d, ds);
+       } = (0, Tc.k)(Hc.f, cF);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L839)

```diff
-             children: [(0, Ks.jsx)(oj.c, {
+             children: [(0, kF.jsx)(Oc.e, {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L844)

```diff
-                 children: (0, oj.e)(xs, ss)
+                 children: (0, Oc.h)(IF, FF)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L847) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L847)

```diff
-                 children: [new Date(ss.at).toLocaleDateString(), "number" === typeof ss.orderId && ` \xb7 ${xs("paymentHistory:order",{orderId:ss.orderId})}`]
+                 children: [new Date(FF.at).toLocaleDateString(), "number" === typeof FF.orderId && ` \xb7 ${IF("paymentHistory:order",{orderId:FF.orderId})}`]
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L850)

```diff
-           }, (0, lj.c)(ss))))
+           }, (0, Hc.d)(FF))))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L854-L859` → after: `L854-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L854-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L854-L859) · [Before (L854-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L854-L859)

```diff
-     var Ij = xs(11324),
-       Qj = xs(1469),
-       kj = xs(1429),
-       Pj = xs(1607),
-       nj = xs(447),
-       Mj = xs(3964);
+     var hc = IF(11260),
+       mc = IF(1434),
+       nc = IF(1400),
+       Zc = IF(1576),
+       jc = IF(440),
+       Nc = IF(3887);
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L863)

```diff
-         ...nj.yc.appStore
+         ...jc.jc.appStore
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L867)

```diff
-         ...nj.yc.googlePlay
+         ...jc.jc.googlePlay
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L871)

```diff
-         ...nj.yc.discord
+         ...jc.jc.discord
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L882)

```diff
-       } = (0, rs.I)();
+       } = (0, bF.F)();
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L894` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L894) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L894)

```diff
-           }), (0, Ks.jsx)(Mj.d, {
+           }), (0, kF.jsx)(Nc.e, {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L918` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L918) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L918)

```diff
-       } = (0, rs.I)(), Bs = ss => null === ss ? "" : (0, rs.e)(fs.code, ds.message, ss, {
+       } = (0, bF.F)(), sF = FF => null === FF ? "" : (0, bF.g)(KF.code, cF.message, FF, {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L933)

```diff
-     var sd = xs(6131);
+     var Wc = IF(6042);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L942)

```diff
-       } = (0, Os.d)(), {
+       } = (0, SF.e)(), {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L944)

```diff
-       } = (0, rs.I)(), [Ys, Xs] = (0, fs.useState)(!1), [Es, Ns] = (0, fs.useState)(null), ws = (0, fs.useRef)(ds);
+       } = (0, bF.F)(), [uF, iF] = (0, KF.useState)(!1), [oF, GF] = (0, KF.useState)(null), QF = (0, KF.useRef)(cF);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L951` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L951) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L951)

```diff
-         children: [(0, Ks.jsxs)(qs.Q, {
+         children: [(0, kF.jsxs)(rF.J, {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L958-L959` → after: `L958-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L958-L959) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L958-L959)

```diff
-                   if (!ws.current) return Qj.c.ok();
-                   const fs = (0, os.c)(xs.getPlayerName(), !gs.featureFlags.canSeeRealPlayerNames);
+                   if (!QF.current) return mc.b.ok();
+                   const KF = (0, OF.d)(IF.getPlayerName(), !RF.featureFlags.canSeeRealPlayerNames);
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L979-L980` → after: `L979-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L979-L980) · [Before (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L979-L980)

```diff
-                     }).getResult()) return Qj.c.ok();
-                   const Bs = await (0, Zs.postJsonWithMetricsCookiesAndJsonResponse)(`${kj.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
+                     }).getResult()) return mc.b.ok();
+                   const sF = await (0, TF.postJsonWithMetricsCookiesAndJsonResponse)(`${nc.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L985)

```diff
-                   if (Bs.error) return Qj.c.error(Bs.error);
+                   if (sF.error) return mc.b.error(sF.error);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L995-L996` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L995-L996) · [Before (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L995-L996)

```diff
-                   }).getResult(), (0, ys.isDiscordClient)() && (await Pj.l.discordActivity()).exit("User deleted their account");
-                   return sd.b.stopRecordingHere("the player deleted their account", {
+                   }).getResult(), (0, PF.isDiscordClient)() && (await Zc.j.discordActivity()).exit("User deleted their account");
+                   return Wc.d.stopRecordingHere("the player deleted their account", {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L998)

```diff
-                   }), (0, Cs.d)(xs.whamm, {
+                   }), (0, dF.f)(IF.whamm, {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1000` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1000) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1000)

```diff
-                   }), Qj.c.ok()
+                   }), mc.b.ok()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1013` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1013) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1013)

```diff
-             children: (0, Ks.jsx)(Ws.d, {})
+             children: (0, kF.jsx)(DF.b, {})
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1029)

```diff
-         } = await (0, Nj.j)(ks.b.getPlayerProfile(ss, {
+         } = await (0, Gc.i)(nF.d.getPlayerProfile(FF, {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1032)

```diff
-         return null !== ds && Date.now() - ds >= 7 * Ps.g
+         return null !== cF && Date.now() - cF >= 7 * ZF.f
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1037-L1039` → after: `L1037-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1037-L1039) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1037-L1039)

```diff
-     var fd = xs(5476),
-       Jd = xs(5487),
-       Bd = xs(5484);
+     var II = IF(5391),
+       KI = IF(5407),
+       sI = IF(5402);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1047) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1047)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1050)

```diff
-       } = (0, Zj.j)(fd.d, ds), Gs = null === fs ? null : (0, fd.f)(fs);
+       } = (0, Tc.k)(II.b, cF), AF = null === KF ? null : (0, II.f)(KF);
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1056)

```diff
-         }), null === Gs && !Bs && (0, Ks.jsx)(Ws.d, {}), null === Gs && Bs && (0, Ks.jsxs)("div", {
+         }), null === AF && !sF && (0, kF.jsx)(DF.b, {}), null === AF && sF && (0, kF.jsxs)("div", {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1061` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1061) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1061)

```diff
-               fd.d.refresh()
+               II.b.refresh()
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1075` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1075) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1075)

```diff
-             const Bs = Bd.c[fs];
+             const sF = sI.d[KF];
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1081` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1081) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1081)

```diff
-               }), (0, Ks.jsx)(qs.g, {
+               }), (0, kF.jsx)(rF.h, {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1088) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1088)

```diff
-                 children: xs(Bd.e[Bs].text)
+                 children: IF(sI.g[sF].text)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1104` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1104) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1104)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1106-L1108` → after: `L1106-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1106-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1106-L1108) · [Before (L1106-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1106-L1108)

```diff
-       } = (0, Hs.o)(["hideSocialLocationFrom"]), Ls = (0, rj.usePurchasesAllowed)(), Vs = (0, Ij.g)();
-       (0, Xj.l)();
-       const Fs = (0, is.b)(),
+       } = (0, CF.n)(["hideSocialLocationFrom"]), YF = (0, bc.usePurchasesAllowed)(), zF = (0, hc.k)();
+       (0, ic.k)();
+       const BF = (0, JF.e)(),
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1112-L1113` → after: `L1112-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1112-L1113) · [Before (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1112-L1113)

```diff
-         } = (0, Os.d)(),
-         [es, Rs] = (0, fs.useState)(null !== (ds = ps.getPlayerName()) && void 0 !== ds ? ds : ""),
+         } = (0, SF.e)(),
+         [pF, fF] = (0, KF.useState)(null !== (cF = VF.getPlayerName()) && void 0 !== cF ? cF : ""),
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1115` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1115) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1115)

```diff
-         Us = (0, Ps.Oc)((0, rs.q)(Ns.code, "general:timeLeft"), ps.superRankInfo),
+         aF = (0, ZF.yc)((0, bF.n)(GF.code, "general:timeLeft"), VF.superRankInfo),
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1119-L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1121) · [Before (L1119-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1119-L1121)

```diff
-         dj = (0, Ms.t)(sj),
-         xj = (0, ts.e)(sj),
-         fj = (0, Ms.k)(jj.id),
+         Ic = (0, NF.r)(vF.id),
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1126-L1127` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1126-L1127) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1126-L1127)

```diff
-         } = (0, zs.c)(as.c),
-         Ej = xj && (0, Ks.jsxs)(qs.l, {
+         } = (0, yF.b)(lF.e),
+         oc = cc && (0, kF.jsxs)(rF.m, {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1130` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1130) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1130)

```diff
-             (0, yj.q)({
+             (0, Pc.o)({
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1136` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1136) · [Before (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1136)

```diff
-           children: [(0, Ks.jsx)(Ms.i, {}), Es(fj.giftKey)]
+           children: [(0, kF.jsx)(NF.k, {}), oF(Ic.giftKey)]
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1138-L1141` → after: `L1138-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1138-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1138-L1141) · [Before (L1138-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1138-L1141)

```diff
-         qj = (0, Ms.j)(ps.getPlayerRanks(), sj),
-         Nj = (0, Ms.o)(ps.superRankInfo, sj),
-         Kj = jj.id !== ns.o.id || (0, Ps.dd)(ps.superRankInfo),
-         wj = Kj && !qj && (0, Ps.dd)(ps.superRankInfo) ? ps.superRankInfo : null,
+         rc = (0, NF.n)(VF.getPlayerRanks(), WF),
+         Gc = (0, NF.t)(VF.superRankInfo, WF),
+         kc = vF.id !== jF.n.id || (0, ZF.Rc)(VF.superRankInfo),
+         Qc = kc && !rc && (0, ZF.Rc)(VF.superRankInfo) ? VF.superRankInfo : null,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1149` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1149) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1149)

```diff
-       (0, Ts.d)(uj, Gs);
+       (0, qF.b)(tc, AF);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1151)

```diff
-         ej = (0, Is.f)({
+         pc = (0, hF.c)({
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1161` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1161) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1161)

```diff
-         Zj = (0, fs.useCallback)((() => ks.b.getPlayerProfile(ps, {
+         Tc = (0, KF.useCallback)((() => nF.d.getPlayerProfile(VF, {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1170) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1170)

```diff
-         ss !== es && ((0, os.o)(ss) ? (ss = (0, os.r)(ss), vs(Es("homePage:nameCharacters"))) : vs(null), pj.current && (pj.current.value = ss), Rs(ss))
+         FF !== pF && ((0, OF.l)(FF) ? (FF = (0, OF.p)(FF), xF(oF("homePage:nameCharacters"))) : xF(null), Vc.current && (Vc.current.value = FF), fF(FF))
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1176` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1176) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1176)

```diff
-         Rs(null !== (ss = ps.getPlayerName()) && void 0 !== ss ? ss : "")
+         fF(null !== (FF = VF.getPlayerName()) && void 0 !== FF ? FF : "")
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1180` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1180) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1180)

```diff
-         return vj(!0), cj([]), ks.b.getPlayerProfile(ps, {
+         return xc(!0), Lc([]), nF.d.getPlayerProfile(VF, {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1208` → after: `L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1208) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1208)

```diff
-                 to: (0, ms.j)({
+                 to: (0, UF.h)({
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1216)

```diff
-                 children: [(0, Ks.jsx)(Xs.e, {
+                 children: [(0, kF.jsx)(iF.b, {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1225)

```diff
-                 children: [gs.featureFlags.canChangeName && (0, Ks.jsx)(bs.e, {
+                 children: [RF.featureFlags.canChangeName && (0, kF.jsx)(eF.b, {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1228` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1228) · [Before (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1228)

```diff
-                   maxLength: os.i,
+                   maxLength: OF.g,
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1233)

```diff
-                   forcedText: Vj || !gs.featureFlags.canChangeName ? es : null,
+                   forcedText: zc || !RF.featureFlags.canChangeName ? pF : null,
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1239)

```diff
-                     lj((0, os.g)())
+                     Hc((0, OF.e)())
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1241` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1241) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1241)

```diff
-                   children: (0, Ks.jsx)(Xs.e, {
+                   children: (0, kF.jsx)(iF.b, {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1247)

```diff
-                   children: (0, os.c)(es, !gs.featureFlags.canSeeRealPlayerNames)
+                   children: (0, OF.d)(pF, !RF.featureFlags.canSeeRealPlayerNames)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1253-L1255` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1253) · [Before (L1253-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1253-L1255)

```diff
-                   es.length < os.m ? vs(Es("homePage:changeNameMinLengthError", {
-                     length: os.m
-                   })) : es.length > os.i ? vs(Es("homePage:changeNameMaxLengthError", {
+                   pF.length < OF.i ? xF(oF("homePage:changeNameMinLengthError", {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1257` → after: `L1255-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1255-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1255-L1257) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1257)

```diff
-                   })) : (Fj(!0), vs(null), (0, As.j)(ps, es).then((ss => {
+                   })) : pF.length > OF.g ? xF(oF("homePage:changeNameMaxLengthError", {
+                     length: OF.g
+                   })) : (Bc(!0), xF(null), (0, XF.i)(VF, pF).then((FF => {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1267)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1269-L1272` → after: `L1269-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1269-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1269-L1272) · [Before (L1269-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1269-L1272)

```diff
-               if ((0, Aj.r)(ws)) {
-                 const ss = (0, rs.q)(Ns.code, "general:timeLeft"),
-                   ds = (0, Ps.tb)(ss, Date.now(), ws + Aj.n);
-                 return `${Es("settingsMenu:hideSocialLocation")} (${Es("general:timeLeft",{time:ds})})`
+               if ((0, Xc.n)(QF)) {
+                 const FF = (0, bF.n)(GF.code, "general:timeLeft"),
+                   cF = (0, ZF.pb)(FF, Date.now(), QF + Xc.m);
+                 return `${oF("settingsMenu:hideSocialLocation")} (${oF("general:timeLeft",{time:cF})})`
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1277)

```diff
-               const ss = !(0, Aj.r)(ws);
+               const FF = !(0, Xc.n)(QF);
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1281` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1281) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1281)

```diff
-               }), Oj(!0), ks.b.setHideSocialLocation(ps, ss).then((() => {
+               }), Sc(!0), nF.d.setHideSocialLocation(VF, FF).then((() => {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1289` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1289) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1289)

```diff
-             checked: (0, Aj.r)(ws),
+             checked: (0, Xc.n)(QF),
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1296)

```diff
-             }), Hj && (0, Ks.jsx)(Ws.d, {}), !Hj && (0, Ks.jsx)(zj.b, {
+             }), Cc && (0, kF.jsx)(DF.b, {}), !Cc && (0, kF.jsx)(yc.b, {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1307` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1307) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1307)

```diff
-             }), (0, Ks.jsx)(Qs.c, {
+             }), (0, kF.jsx)(mF.b, {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1314) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1314)

```diff
-               }), (0, Ks.jsxs)(qs.Q, {
+               }), (0, kF.jsxs)(rF.J, {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1316` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1316) · [Before (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1316)

```diff
-                   (0, Cs.d)(ps.whamm)
+                   (0, dF.f)(VF.whamm)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1323)

```diff
-                 children: [(0, Ks.jsx)(Xs.e, {
+                 children: [(0, kF.jsx)(iF.b, {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1332` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1332) · [Before (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1332)

```diff
-               children: (0, Ks.jsx)(Ms.e, {
+               children: (0, kF.jsx)(NF.g, {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1342)

```diff
-               children: (0, Ks.jsx)(Ms.e, {
+               children: (0, kF.jsx)(NF.g, {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1350)

```diff
-               children: [(0, Ks.jsxs)(qs.l, {
+               children: [(0, kF.jsxs)(rF.m, {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1353) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1353)

```diff
-                   (0, yj.q)({
+                   (0, Pc.o)({
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1359)

```diff
-                 children: [(0, Ks.jsx)(Ms.i, {}), Es(null !== Nj ? "store:upgradeToHyperRank" : fj.getKey)]
+                 children: [(0, kF.jsx)(NF.k, {}), oF(null !== Gc ? "store:upgradeToHyperRank" : Ic.getKey)]
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1363) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1363)

```diff
-             }), (0, Ks.jsx)(Ij.d, {
+             }), (0, kF.jsx)(hc.e, {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1370` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1370) · [Before (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1370)

```diff
-               children: [(0, Ks.jsx)(Ms.e, {
+               children: [(0, kF.jsx)(NF.g, {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1380` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1380) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1380)

```diff
-               children: [!(0, Ps.dd)(ps.superRankInfo) && (0, Ks.jsxs)(qs.l, {
+               children: [!(0, ZF.Rc)(VF.superRankInfo) && (0, kF.jsxs)(rF.m, {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1386` → after: `L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1386) · [Before (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1386)

```diff
-                 children: [(0, Ks.jsx)(Ms.i, {}), Es("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
+                 children: [(0, kF.jsx)(NF.k, {}), oF("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1394` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1394) · [Before (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1394)

```diff
-             }), (0, Ks.jsx)(Ij.d, {
+             }), (0, kF.jsx)(hc.e, {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1426-L1431` → after: `L1426-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1426-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1426-L1431) · [Before (L1426-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1426-L1431)

```diff
-     var rd = xs(36527),
-       Ed = xs(5012),
-       qd = xs(1755),
-       Nd = xs(2421),
-       Kd = xs(10938),
-       wd = xs(36535);
+     var bI = IF(36318),
+       oI = IF(4942),
+       rI = IF(1692),
+       GI = IF(2361),
+       kI = IF(10886),
+       QI = IF(36325);
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1436-L1437` → after: `L1436-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1436-L1437) · [Before (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1436-L1437)

```diff
-       } = (0, rs.I)();
-       return (0, Nd.j)("localPlayerAlive") ? (0, Ks.jsx)(Kd.c, {
+       } = (0, bF.F)();
+       return (0, GI.h)("localPlayerAlive") ? (0, kF.jsx)(kI.b, {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1441` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1441) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1441)

```diff
-         onClick: wd.g
+         onClick: QI.d
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1444` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1444) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1444)

```diff
-     var Vd = xs(36546);
+     var zI = IF(36344);
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1452)

```diff
-         } = (0, rs.I)(), {
+         } = (0, bF.F)(), {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1456` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1456) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1456)

```diff
-         } = (0, Hs.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Xs = (0, ps.g)("hideCoordinates");
+         } = (0, CF.n)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), iF = (0, VF.e)("hideCoordinates");
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1473) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1473)

```diff
-             }), (0, Ks.jsx)(rd.e, {})]
+             }), (0, kF.jsx)(bI.f, {})]
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1482-L1483` → after: `L1482-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1482-L1483) · [Before (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1482-L1483)

```diff
-             }), (0, Ks.jsx)(Ed.d, {
-               options: Object.entries(rs.i).map((ss => {
+             }), (0, kF.jsx)(oI.e, {
+               options: Object.entries(bF.j).map((FF => {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1506` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1506) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1506)

```diff
-           }), ds && Ys && (0, Vd.b)() && (0, Ks.jsx)(Ld, {}), !(0, gs.isMobileApp)() && (0, qd.k)() && gs.featureFlags.useForceRotateForceFullscreenOverlay && (0, Ks.jsx)(cs.e, {
+           }), cF && uF && (0, zI.e)() && (0, kF.jsx)(YI, {}), !(0, RF.isMobileApp)() && (0, rI.l)() && RF.featureFlags.useForceRotateForceFullscreenOverlay && (0, kF.jsx)(LF.c, {
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1514` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1514) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1514)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1523` → after: `L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1523) · [Before (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1523)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1532` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1532) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1532)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1540` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1540) · [Before (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1540)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1548` → after: `L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1548) · [Before (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1548)

```diff
-           }), (0, Pj.z)() && (0, Ks.jsx)(cs.e, {
+           }), (0, Zc.z)() && (0, kF.jsx)(LF.c, {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1556)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1564` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1564) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1564)

```diff
-           }), gs.featureFlags.useSocialFeatures && (0, Ks.jsx)(cs.e, {
+           }), RF.featureFlags.useSocialFeatures && (0, kF.jsx)(LF.c, {
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1572` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1572) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1572)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1580)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1595` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1595) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1595)

```diff
-         } = (0, rs.I)(), {
+         } = (0, bF.F)(), {
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1599` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1599) · [Before (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1599)

```diff
-         } = (0, Hs.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
+         } = (0, CF.n)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1602) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1602)

```diff
-           children: [(0, Ks.jsx)(cs.l, {
+           children: [(0, kF.jsx)(LF.h, {
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1614` → after: `L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1614) · [Before (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1614)

```diff
-           }), (0, Ks.jsx)(cs.l, {
+           }), (0, kF.jsx)(LF.h, {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1626` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1626) · [Before (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1626)

```diff
-           }), (0, Ks.jsx)(cs.e, {
+           }), (0, kF.jsx)(LF.c, {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1638-L1642` → after: `L1638-L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1638-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1638-L1642) · [Before (L1638-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1638-L1642)

```diff
-     var pd = xs(1147),
-       ud = xs(1765),
-       gd = xs(3791),
-       ed = xs(3778),
-       Rd = xs(2699);
+     var SI = IF(1150),
+       VI = IF(1710),
+       tI = IF(3714),
+       RI = IF(3701),
+       pI = IF(2607);
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1652` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1652) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1652)

```diff
-       } = (0, rs.I)(), ds = (0, Rd.c)(), {
+       } = (0, bF.F)(), cF = (0, pI.c)(), {
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1654` → after: `L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1654) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1654)

```diff
-       } = (0, Hs.o)(["mobilePushNotificationsCanAsk"]), [Bs, Gs] = (0, fs.useState)(null), [Ys, Xs] = (0, fs.useState)(!1), [Es, Ns] = (0, fs.useState)(null), [ws, Ls] = (0, fs.useState)(!1), Vs = (0, fs.useCallback)((() => {
+       } = (0, CF.n)(["mobilePushNotificationsCanAsk"]), [sF, AF] = (0, KF.useState)(null), [uF, iF] = (0, KF.useState)(!1), [oF, GF] = (0, KF.useState)(null), [QF, YF] = (0, KF.useState)(!1), zF = (0, KF.useCallback)((() => {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1661` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1661) · [Before (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1661)

```diff
-         (0, ed.g)().then((ss => {
+         (0, RI.f)().then((FF => {
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1669` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1669) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1669)

```diff
-       }), [Fs, xs]), (0, ud.e)(gd.g, Vs);
+       }), [BF, IF]), (0, VI.e)(tI.f, zF);
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1688` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1688) · [Before (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1688)

```diff
-                 count: null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs[ds]) && void 0 !== xs ? xs : 0
+                 count: null !== (IF = null === sF || void 0 === sF ? void 0 : sF[cF]) && void 0 !== IF ? IF : 0
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1706-L1709` → after: `L1706-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1706-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1706-L1709) · [Before (L1706-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1706-L1709)

```diff
-     var Wd = xs(4012),
-       cd = xs(3764),
-       Hd = xs(2268),
-       vd = xs(31);
+     var eI = IF(3943),
+       DI = IF(3689),
+       LI = IF(2196),
+       CI = IF(49);
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1716` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1716) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1716)

```diff
-         if (ss.remindersOn || (0, Hs.f)(Hs.c.get("gameState"))) return null;
+         if (FF.remindersOn || (0, CF.d)(CF.c.get("gameState"))) return null;
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1718-L1719` → after: `L1718-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1718-L1719) · [Before (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1718-L1719)

```diff
-         if (null !== vd.i.getItem(ds)) return null;
-         const [xs, fs] = await Promise.all([(0, ed.g)().catch((ss => (console.error("Couldn't tell whether this device can take push notifications:", ss), null))), yd()]);
+         if (null !== CI.g.getItem(cF)) return null;
+         const [IF, KF] = await Promise.all([(0, RI.f)().catch((FF => (console.error("Couldn't tell whether this device can take push notifications:", FF), null))), qI()]);
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1733` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1733) · [Before (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1733)

```diff
-       const ds = (0, Wd.w)({
+       const cF = (0, eI.u)({
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1738` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1738) · [Before (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1738)

```diff
-       "rejected" === fs.status && console.error("Failed to turn on Lucky Skin Block reminders:", fs.reason), "rejected" === Bs.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Bs.reason), "rejected" !== fs.status && "rejected" !== Bs … [truncated]
+       "rejected" === KF.status && console.error("Failed to turn on Lucky Skin Block reminders:", KF.reason), "rejected" === sF.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sF.reason), "rejected" !== KF.status && "rejected" !== sF … [truncated]
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1774` → after: `L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1774) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1774)

```diff
-       } = (0, rs.I)(), Gs = (0, Rd.c)(), [Xs, Es] = (0, fs.useState)(null), [qs, Ns] = (0, fs.useState)(!1), [ws, Ls] = (0, fs.useState)(null);
+       } = (0, bF.F)(), AF = (0, pI.c)(), [iF, oF] = (0, KF.useState)(null), [rF, GF] = (0, KF.useState)(!1), [QF, YF] = (0, KF.useState)(null);
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1776` → after: `L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1776) · [Before (L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1776)

```diff
-         "remindersOn" === ds && (0, ed.g)().then((ss => {
+         "remindersOn" === cF && (0, RI.f)().then((FF => {
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1781) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1781)

```diff
-       }), [ds, Gs]), (0, Ks.jsx)(cs.e, {
+       }), [cF, AF]), (0, kF.jsx)(LF.c, {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1786` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1786) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1786)

```diff
-         checked: null !== Xs && void 0 !== Xs ? Xs : xs,
+         checked: null !== iF && void 0 !== iF ? iF : IF,
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1791-L1792` → after: `L1791-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1791-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1791-L1792) · [Before (L1791-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1791-L1792)

```diff
-           })), (0, Wd.s)("daily_drop.setting", `${Ad[ds].reportAs}_${ss?"on":"off"}`), "remindersOn" === ds && Ud().then((ss => {
-             vd.i.setItem(ss, !0)
+           })), (0, eI.s)("daily_drop.setting", `${dI[cF].reportAs}_${FF?"on":"off"}`), "remindersOn" === cF && xI().then((FF => {
+             CI.g.setItem(FF, !0)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1795` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1795) · [Before (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1795)

```diff
-           })), (0, Wd.w)("hidden" === ds ? {
+           })), (0, eI.u)("hidden" === cF ? {
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1800` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1800) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1800)

```diff
-             console.error(`Failed to save the Lucky Skin Block's ${ds} setting:`, ss), Gs.current && Ns(!0)
+             console.error(`Failed to save the Lucky Skin Block's ${cF} setting:`, FF), AF.current && GF(!0)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1810` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1810) · [Before (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1810)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1812` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1812) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1812)

```diff
-       } = (0, Hs.o)(["clientEscMenuOptions"]), {
+       } = (0, CF.n)(["clientEscMenuOptions"]), {
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1814` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1814) · [Before (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1814)

```diff
-       } = (0, Os.d)(), fs = xs.dailyDrop;
+       } = (0, SF.e)(), KF = IF.dailyDrop;
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1817)

```diff
-         children: [gs.featureFlags.useSocialFeatures && (0, Ks.jsx)(cs.i, {
+         children: [RF.featureFlags.useSocialFeatures && (0, kF.jsx)(LF.g, {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1819` → after: `L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1819) · [Before (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1819)

```diff
-           options: pd.b.map((ds => ({
+           options: SI.e.map((cF => ({
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1831` → after: `L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1831) · [Before (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1831)

```diff
-             children: pd.b.map((ds => (0, Ks.jsxs)("div", {
+             children: SI.e.map((cF => (0, kF.jsxs)("div", {
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1848-L1859` → after: `L1848-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1848-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1848-L1859) · [Before (L1848-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1848-L1859)

```diff
-     var od = xs(5911),
-       md = xs(856),
-       Id = xs(976),
-       Qd = xs(1108),
-       kd = xs(4523),
-       Pd = xs(4519),
-       nd = xs(36551),
-       Md = xs(744),
-       td = xs(19),
-       hd = xs(1183),
-       Dd = xs(1205),
-       sx = xs(1192);
+     var lI = IF(5832),
+       HI = IF(879),
+       OI = IF(988),
+       UI = IF(1122),
+       hI = IF(4461),
+       mI = IF(4453),
+       nI = IF(36347),
+       ZI = IF(741),
+       jI = IF(34),
+       NI = IF(1186),
+       wI = IF(1203),
+       EI = IF(1191);
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1864)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1866` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1866) · [Before (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1866)

```diff
-       } = (0, Hs.o)(["clientEscMenuOptions"]), xs = (0, sx.m)(hd.x), Bs = (0, fs.useRef)({
+       } = (0, CF.n)(["clientEscMenuOptions"]), IF = (0, EI.s)(NI.u), sF = (0, KF.useRef)({
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1870` → after: `L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1870) · [Before (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1870)

```diff
-       Bs.current.landscape ||= (0, Dd.c)(), Bs.current.portrait ||= (0, Dd.f)();
+       sF.current.landscape ||= (0, wI.b)(), sF.current.portrait ||= (0, wI.e)();
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1881-L1884` → after: `L1881-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1881-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1881-L1884) · [Before (L1881-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1881-L1884)

```diff
-           return (0, Ks.jsx)(cs.l, {
-             name: Bs ? `${ss("settingsMenu:fieldOfView")} (${Ys})` : ss("settingsMenu:fieldOfView"),
-             min: hd.h,
-             max: hd.g,
+           return (0, kF.jsx)(LF.h, {
+             name: sF ? `${FF("settingsMenu:fieldOfView")} (${uF})` : FF("settingsMenu:fieldOfView"),
+             min: NI.f,
+             max: NI.e,
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1898-L1901` → after: `L1898-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1898-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1898-L1901) · [Before (L1898-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1898-L1901)

```diff
-     var dx = xs(1015),
-       xx = xs(2304),
-       fx = xs(5813),
-       Jx = xs(5704);
+     var WI = IF(1032),
+       vI = IF(2240),
+       FK = IF(5744),
+       cK = IF(5636);
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1908` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1908) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1908)

```diff
-       return Bx.has(ss) ? es.gameBridge.lookup("lR", null) : null
+       return IK.has(FF) ? pF.gameBridge.lookup("lV", null) : null
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1912` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1912) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1912)

```diff
-       if (!(0, Md.P)(Hs.c.get("clientEscMenuOptions")[ss])) return Hs.c.get("clientEscMenuOptions")[ss];
+       if (!(0, ZI.y)(CF.c.get("clientEscMenuOptions")[FF])) return CF.c.get("clientEscMenuOptions")[FF];
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1914` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1914) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1914)

```diff
-       return null !== ds ? ds[Bx.get(ss)] : vd.i.getItem(ss)
+       return null !== cF ? cF[IK.get(FF)] : CI.g.getItem(FF)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1922` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1922) · [Before (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1922)

```diff
-             if ((0, Md.P)(vd.i.getItem(ss))) return null;
+             if ((0, ZI.y)(CI.g.getItem(FF))) return null;
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1924` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1924) · [Before (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1924)

```diff
-             return (0, xx.g)((0, fx.c)()[xs], ds[xs], (0, od.f)(ds)[xs])
+             return (0, vI.e)((0, FK.i)()[IF], cF[IF], (0, lI.g)(cF)[IF])
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1932` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1932) · [Before (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1932)

```diff
-           }(ss, xs, Gs) ? Gs : ss, ds
+           }(FF, IF, AF) ? AF : FF, cF
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1948` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1948) · [Before (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1948)

```diff
-       }), vd.i.setItem(ss, xs)
+       }), CI.g.setItem(FF, IF)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1950-L1951` → after: `L1950-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1950-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1950-L1951) · [Before (L1950-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1950-L1951)

```diff
-     var Ex = xs(5819),
-       qx = xs(36556);
+     var iK = IF(5753),
+       bK = IF(36356);
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1957` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1957) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1957)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1959-L1960` → after: `L1959-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1959-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1959-L1960) · [Before (L1959-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1959-L1960)

```diff
-       } = (0, Hs.o)(["clientEscMenuOptions"]), [Bs, Gs] = (0, fs.useState)(!1), [Ys, Xs] = (0, fs.useState)(!1), Es = () => {
-         Gs((0, qx.s)()), Xs((0, Ex.d)("pixelScale"))
+       } = (0, CF.n)(["clientEscMenuOptions"]), [sF, AF] = (0, KF.useState)(!1), [uF, iF] = (0, KF.useState)(!1), oF = () => {
+         AF((0, bK.v)()), iF((0, iK.i)("pixelScale"))
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1963` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1963) · [Before (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1963)

```diff
-       if ((0, fs.useEffect)((() => (Es(), (0, qx.C)(Es))), []), (0, ud.e)("appManagerUpdated|clientEscMenuOptions", Es), dx.D) {
+       if ((0, KF.useEffect)((() => (oF(), (0, bK.A)(oF))), []), (0, VI.e)("appManagerUpdated|clientEscMenuOptions", oF), WI.D) {
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1968) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1968)

```diff
-       return (0, Ks.jsx)(cs.l, {
+       return (0, kF.jsx)(LF.h, {
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1973)

```diff
-         initValue: null !== (ss = xs.pixelScale) && void 0 !== ss ? ss : 1,
+         initValue: null !== (FF = IF.pixelScale) && void 0 !== FF ? FF : 1,
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1975-L1976` → after: `L1975-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1975-L1976) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1975-L1976)

```diff
-           const ds = ss !== Hs.c.get("clientEscMenuOptions").pixelScale || (0, qx.q)();
-           ds && (0, Ex.h)("pixelScale"), Hs.c.setClientEscMenuOptions({
+           const cF = FF !== CF.c.get("clientEscMenuOptions").pixelScale || (0, bK.u)();
+           cF && (0, iK.l)("pixelScale"), CF.c.setClientEscMenuOptions({
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1978` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1978) · [Before (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1978)

```diff
-           }), ds && (0, qx.e)()
+           }), cF && (0, bK.g)()
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1982` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1982) · [Before (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1982)

```diff
-         format: ss => `${ss}x`,
+         format: FF => `${FF}x`,
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1993-L1994` → after: `L1993-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1993-L1994) · [Before (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1993-L1994)

```diff
-       } = (0, rs.I)();
-       return (0, Ks.jsx)(qs.Z, {
+       } = (0, bF.F)();
+       return (0, kF.jsx)(rF.T, {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1999` → after: `L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L1999) · [Before (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L1999)

```diff
-           ds ? (0, Ex.h)("pixelScale") : ((0, Ex.b)("pixelScale"), Hs.c.setClientEscMenuOptions({
+           cF ? (0, iK.l)("pixelScale") : ((0, iK.e)("pixelScale"), CF.c.setClientEscMenuOptions({
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2001) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2001)

```diff
-           })), (0, qx.e)()
+           })), (0, bK.g)()
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2006-L2008` → after: `L2006-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2006-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2006-L2008) · [Before (L2006-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2006-L2008)

```diff
-     var wx = xs(36580),
-       Lx = xs(5902),
-       Vx = xs(36589);
+     var GK = IF(36373),
+       kK = IF(5823),
+       QK = IF(36377);
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2028)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2030) · [Before (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2030)

```diff
-       } = (0, Hs.o)(["clientEscMenuOptions", "showDistantNametags"]), Vs = (0, fs.useRef)(Es("showFog")), Fs = (0, fs.useRef)(Ls.antiAliasing), is = (0, fs.useRef)(Ls.useWebGpu), [Os, us] = (0, fs.useState)(null), [es, Rs] = (0, fs.useState)(!1), [Ss, bs] = (0, fs.useState)((() = … [truncated]
+       } = (0, CF.n)(["clientEscMenuOptions", "showDistantNametags"]), zF = (0, KF.useRef)(oF("showFog")), BF = (0, KF.useRef)(YF.antiAliasing), JF = (0, KF.useRef)(YF.useWebGpu), [SF, tF] = (0, KF.useState)(null), [pF, fF] = (0, KF.useState)(!1), [MF, eF] = (0, KF.useState)((() = … [truncated]
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2035` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2035) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2035)

```diff
-             fs = !ds && dx.D && await (0, Vx.f)(xs);
+             KF = !cF && WI.D && await (0, QK.h)(IF);
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2037) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2037)

```diff
-         })), (0, Pd.j)(gs.featureFlags.settings.canUseShaderPacks) && (0, kd.f)().then((async ds => {
+         })), (0, mI.j)(RF.featureFlags.settings.canUseShaderPacks) && (0, hI.i)().then((async cF => {
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2043` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2043) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2043)

```diff
-             }] = await Promise.all([xs.e(162).then((() => xs(8428))), Promise.all([xs.e(99), xs.e(158)]).then((() => xs(8393)))]);
+             }] = await Promise.all([IF.e(162).then((() => IF(8463))), Promise.all([IF.e(99), IF.e(158)]).then((() => IF(8422)))]);
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2057` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2057) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2057)

```diff
-           } : (0, nd.d)(xs, fs) && !0 === ds ? {
+           } : (0, nI.e)(IF, KF) && !0 === cF ? {
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2067-L2069` → after: `L2067-L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2067-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2067-L2069) · [Before (L2067-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2067-L2069)

```diff
-         zs = (Ls.useWebGpu || (0, nd.d)(Ss, Ws)) && Ss && !0 === Cs,
-         as = (0, ps.g)("lightingOverride"),
-         ls = !(0, Md.P)(as);
+         yF = (YF.useWebGpu || (0, nI.e)(MF, DF)) && MF && !0 === dF,
+         lF = (0, VF.e)("lightingOverride"),
+         HF = !(0, ZI.y)(lF);
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2071` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2071) · [Before (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2071)

```diff
-       ls && (os = as ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
+       HF && (OF = lF ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2074-L2076` → after: `L2074-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2074-L2076) · [Before (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2074-L2076)

```diff
-           const Bs = null !== (ds = ss.showFog) && void 0 !== ds ? ds : Es("showFog"),
-             Gs = null !== (xs = ss.antiAliasing) && void 0 !== xs ? xs : Ls.antiAliasing,
-             Ys = null !== (fs = ss.useWebGpu) && void 0 !== fs ? fs : Ls.useWebGpu,
+           const sF = null !== (cF = FF.showFog) && void 0 !== cF ? cF : oF("showFog"),
+             AF = null !== (IF = FF.antiAliasing) && void 0 !== IF ? IF : YF.antiAliasing,
+             uF = null !== (KF = FF.useWebGpu) && void 0 !== KF ? KF : YF.useWebGpu,
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2078` → after: `L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2078) · [Before (L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2078)

```diff
-           Ns(Xs ? () => cs.o : null)
+           GF(iF ? () => LF.i : null)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2080-L2082` → after: `L2080-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2080-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2080-L2082) · [Before (L2080-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2080-L2082)

```diff
-         Is = (0, ps.g)("fogChunkDistanceOverride"),
-         Qs = (0, ps.g)("fogBlockDistanceOverride"),
-         ks = !(0, Md.P)(Is) || !(0, Md.P)(Qs),
+         hF = (0, VF.e)("fogChunkDistanceOverride"),
+         mF = (0, VF.e)("fogBlockDistanceOverride"),
+         nF = !(0, ZI.y)(hF) || !(0, ZI.y)(mF),
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2084-L2085` → after: `L2084-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2084-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2084-L2085) · [Before (L2084-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2084-L2085)

```diff
-         [ns, Ms] = (0, od.f)(Xs),
-         [ts, hs] = (0, Lx.f)(Xs),
+         [jF, NF] = (0, lI.g)(iF),
+         [wF, EF] = (0, kK.h)(iF),
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2088` → after: `L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2088) · [Before (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2088)

```diff
-         jj = Math.min(null !== (ds = Es("chunkHorizAddDist")) && void 0 !== ds ? ds : Xs[0], ts),
+         vF = Math.min(null !== (cF = oF("chunkHorizAddDist")) && void 0 !== cF ? cF : iF[0], wF),
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2096` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2096) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2096)

```diff
-         children: [(0, Ks.jsx)(cs.l, {
+         children: [(0, kF.jsx)(LF.h, {
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2105) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2105)

```diff
-             !0 === Es("showFog") && ss < Es("fogChunkDistance") && qs("fogChunkDistance", ss), qs("chunkHorizAddDist", ss, dj.toSave(ss, ts, Xs)), td.k.EE("updatedChunkLoadDist")
+             !0 === oF("showFog") && FF < oF("fogChunkDistance") && rF("fogChunkDistance", FF), rF("chunkHorizAddDist", FF, Fc.toSave(FF, wF, iF)), jI.k.YG("updatedChunkLoadDist")
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2108` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2108) · [Before (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2108)

```diff
-         }), (0, Ks.jsx)(cs.l, {
+         }), (0, kF.jsx)(LF.h, {
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2115` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2115) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2115)

```diff
-           initValue: Math.min(null !== (Bs = Es("chunkVertAddDist")) && void 0 !== Bs ? Bs : Xs[1], hs),
+           initValue: Math.min(null !== (sF = oF("chunkVertAddDist")) && void 0 !== sF ? sF : iF[1], EF),
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2117)

```diff
-             qs("chunkVertAddDist", ss, xj.toSave(ss, hs, Xs)), td.k.EE("updatedChunkLoadDist")
+             rF("chunkVertAddDist", FF, cc.toSave(FF, EF, iF)), jI.k.YG("updatedChunkLoadDist")
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2121` → after: `L2121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2121) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2121)

```diff
-         }), (0, Ks.jsx)(cs.e, {
+         }), (0, kF.jsx)(LF.c, {
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2130` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2130) · [Before (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2130)

```diff
-         }), vs.devTools.supports("chunkBorders") && (0, Ks.jsx)(cs.e, {
+         }), xF.devTools.supports("chunkBorders") && (0, kF.jsx)(LF.c, {
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2139) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2139)

```diff
-         }), (0, Ks.jsx)(cs.e, {
+         }), (0, kF.jsx)(LF.c, {
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2150` → after: `L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2150) · [Before (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2150)

```diff
-           children: [(0, Ks.jsx)(cs.e, {
+           children: [(0, kF.jsx)(LF.c, {
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2164` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2164) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2164)

```diff
-           }), (0, Ks.jsx)(cs.l, {
+           }), (0, kF.jsx)(LF.h, {
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2167` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2167) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2167)

```diff
-             max: md.e.maxChunkHorizAddDistance,
+             max: HI.g.maxChunkHorizAddDistance,
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2169` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2169) · [Before (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2169)

```diff
-             initValue: null !== (Gs = Ls.fogChunkDistance) && void 0 !== Gs ? Gs : Xs[0],
+             initValue: null !== (AF = YF.fogChunkDistance) && void 0 !== AF ? AF : iF[0],
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2173` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2173) · [Before (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2173)

```diff
-               }), td.k.EE("fogChunkDistanceChanged", ss)
+               }), jI.k.YG("fogChunkDistanceChanged", FF)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2184` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2184) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2184)

```diff
-         }), !dx.D && (0, Ks.jsx)(cs.e, {
+         }), !WI.D && (0, kF.jsx)(LF.c, {
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2194` → after: `L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2194) · [Before (L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2194)

```diff
-         }), (0, Ks.jsx)(jx, {}), (0, Ks.jsx)(cs.e, {
+         }), (0, kF.jsx)(gI, {}), (0, kF.jsx)(LF.c, {
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2203` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2203) · [Before (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2203)

```diff
-         }), dx.D && (0, Ks.jsx)(cs.i, {
+         }), WI.D && (0, kF.jsx)(LF.g, {
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2223` → after: `L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2223) · [Before (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2223)

```diff
-         }), (0, Ks.jsx)(cs.e, {
+         }), (0, kF.jsx)(LF.c, {
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2229` → after: `L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2229) · [Before (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2229)

```diff
-             }), (0, Ex.h)("antiAliasing"), Hs.c.setClientEscMenuOptions({
+             }), (0, iK.l)("antiAliasing"), CF.c.setClientEscMenuOptions({
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2234` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2234) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2234)

```diff
-         }), (0, Ks.jsx)(Nx, {}), (0, Ks.jsx)(cs.e, {
+         }), (0, kF.jsx)(oK, {}), (0, kF.jsx)(LF.c, {
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2243` → after: `L2243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2243) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2243)

```diff
-         }), dx.D && (0, Ks.jsx)(cs.e, {
+         }), WI.D && (0, kF.jsx)(LF.c, {
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2245` → after: `L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2245) · [Before (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2245)

```diff
-           checked: (0, wx.c)(),
+           checked: (0, GK.b)(),
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2252` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2252) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2252)

```diff
-         }), (0, Ks.jsx)(cs.e, {
+         }), (0, kF.jsx)(LF.c, {
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2267-L2271` → after: `L2267-L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2267-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2267-L2271) · [Before (L2267-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2267-L2271)

```diff
-     var Ox = xs(10916),
-       px = xs(36595),
-       ux = xs(10924),
-       gx = xs(10972),
-       ex = xs(36600);
+     var BK = IF(10854),
+       JK = IF(36380),
+       SK = IF(10872),
+       VK = IF(10933),
+       tK = IF(36388);
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2299` → after: `L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2299) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2299)

```diff
-       return `${ss} px`
+       return `${FF} px`
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2303` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2303) · [Before (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2303)

```diff
-       return `${ss}%`
+       return `${FF}%`
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2313-L2314` → after: `L2313-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2313-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2313-L2314) · [Before (L2313-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2313-L2314)

```diff
-       } = (0, rs.I)(), Bs = (ss, fs) => {
-         xs((0, ex.t)(ds, ss, fs))
+       } = (0, bF.F)(), sF = (FF, KF) => {
+         IF((0, tK.s)(cF, FF, KF))
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2321-L2322` → after: `L2321-L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2321-L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2321-L2322) · [Before (L2321-L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2321-L2322)

```diff
-         } = ex.b[ss];
-         return (0, Ks.jsx)(cs.l, {
+         } = tK.e[FF];
+         return (0, kF.jsx)(LF.h, {
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2333` → after: `L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2333) · [Before (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2333)

```diff
-       }, Ys = (ss, xs, Gs) => (0, Ks.jsx)(gx.b, {
+       }, uF = (FF, IF, AF) => (0, kF.jsx)(VK.e, {
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2335) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2335)

```diff
-         value: (0, ex.i)(ds[xs]),
+         value: (0, tK.l)(cF[IF]),
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2342-L2343` → after: `L2342-L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2342-L2343) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2342-L2343)

```diff
-             colour: (0, ex.i)(ds),
-             label: fs(`crosshairSettings:color_${xs}`)
+             colour: (0, tK.l)(cF),
+             label: KF(`crosshairSettings:color_${IF}`)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2348` → after: `L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2348) · [Before (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2348)

```diff
-           const ds = (0, ex.o)(ss);
+           const cF = (0, tK.n)(FF);
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2351` → after: `L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2351) · [Before (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2351)

```diff
-       }), Xs = ["lines", "dot", "circle"].filter((ss => ds[ss])), Es = (ss, xs, fs) => (0, Ks.jsx)(cs.e, {
+       }), iF = ["lines", "dot", "circle"].filter((FF => cF[FF])), oF = (FF, IF, KF) => (0, kF.jsx)(LF.c, {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2361) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2361)

```diff
-         children: [(0, Ks.jsx)(cs.i, {
+         children: [(0, kF.jsx)(LF.g, {
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2389-L2393` → after: `L2389-L2393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2389-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2389-L2393) · [Before (L2389-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2389-L2393)

```diff
-     var Ux = xs(1501),
-       Tx = xs(6225),
-       yx = xs(6342),
-       Zx = xs(6385),
-       Cx = xs(6395);
+     var CK = IF(1473),
+       xK = IF(6139),
+       aK = IF(6259),
+       qK = IF(6305),
+       PK = IF(6315);
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2399-L2400` → after: `L2399-L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2399-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2399-L2400) · [Before (L2399-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2399-L2400)

```diff
-         backgroundImage: `url(${ss})`,
-         backgroundSize: `${zx} ${zx}`,
+         backgroundImage: `url(${FF})`,
+         backgroundSize: `${dK} ${dK}`,
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2434` → after: `L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2434) · [Before (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2434)

```diff
-         ...ex.e,
+         ...tK.f,
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2443` → after: `L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2443) · [Before (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2443)

```diff
-         settings: ex.e
+         settings: tK.f
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2509` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2509) · [Before (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2509)

```diff
-     var Qx = xs(36609);
+     var UK = IF(36397);
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2544` → after: `L2544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2544) · [Before (L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2544)

```diff
-       } = (0, rs.I)();
+       } = (0, bF.F)();
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2554` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2554) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2554)

```diff
-           children: (0, Ks.jsx)(Xs.e, {
+           children: (0, kF.jsx)(iF.b, {
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2558` → after: `L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2558) · [Before (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2558)

```diff
-           label: Bs(`crosshairSettings:bg_${ss}`),
+           label: sF(`crosshairSettings:bg_${FF}`),
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2577) · [Before (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2577)

```diff
-       } = (0, rs.I)(), Xs = function(ss) {
+       } = (0, bF.F)(), iF = function(FF) {
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2579` → after: `L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2579) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2579)

```diff
-         return null !== (ds = mx.find((ds => (0, ex.r)(ds.settings, ss, Ix)))) && void 0 !== ds ? ds : null
+         return null !== (cF = HK.find((cF => (0, tK.r)(cF.settings, FF, OK)))) && void 0 !== cF ? cF : null
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2607` → after: `L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2607) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2607)

```diff
-               children: (0, Ks.jsx)(Qx.c, {
+               children: (0, kF.jsx)(UK.e, {
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2614` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2614) · [Before (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2614)

```diff
-               children: Gs(`crosshairSettings:preset_${ss.id}`)
+               children: AF(`crosshairSettings:preset_${FF.id}`)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2620` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2620) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2620)

```diff
-     var Mx = xs(2021);
+     var ZK = IF(1953);
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2679) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2679)

```diff
-           children: (0, Ks.jsx)(Qx.c, {
+           children: (0, kF.jsx)(UK.e, {
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2702-L2703` → after: `L2702-L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2702-L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2702-L2703) · [Before (L2702-L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2702-L2703)

```diff
-       } = (0, rs.I)(), Fs = (0, fs.useRef)(null);
-       (0, Ux.s)("popup", Fs, Ls),
+       } = (0, bF.F)(), BF = (0, KF.useRef)(null);
+       (0, CK.u)("popup", BF, YF),
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2748` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2748) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2748)

```diff
-         children: [(0, Ks.jsx)(Qx.c, {
+         children: [(0, kF.jsx)(UK.e, {
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2770` → after: `L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2770) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2770)

```diff
-             }), (0, Ks.jsx)(qs.Z, {
+             }), (0, kF.jsx)(rF.T, {
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2776` → after: `L2776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2776) · [Before (L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2776)

```diff
-               children: (0, Ks.jsx)(Xs.e, {
+               children: (0, kF.jsx)(iF.b, {
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2800-L2801` → after: `L2800-L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2800-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2800-L2801) · [Before (L2800-L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2800-L2801)

```diff
-     var jf = xs(4228),
-       df = xs(36615);
+     var gK = IF(4160),
+       WK = IF(36412);
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2810` → after: `L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2810) · [Before (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2810)

```diff
-       } = (0, rs.I)(), Gs = (0, df.j)(ds), [Es, Ns] = (0, jf.j)(), [ws, Ls] = (0, fs.useState)(!1), Vs = (0, fs.useRef)(null), [Fs, is] = (0, jf.j)(), [Os, ps] = (0, fs.useState)(!1);
+       } = (0, bF.F)(), AF = (0, WK.h)(cF), [oF, GF] = (0, gK.j)(), [QF, YF] = (0, KF.useState)(!1), zF = (0, KF.useRef)(null), [BF, JF] = (0, gK.j)(), [SF, VF] = (0, KF.useState)(!1);
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2815` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2815) · [Before (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2815)

```diff
-           children: [(0, Ks.jsxs)(qs.Z, {
+           children: [(0, kF.jsxs)(rF.T, {
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2827` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2827) · [Before (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2827)

```diff
-             children: [(0, Ks.jsx)(Xs.e, {
+             children: [(0, kF.jsx)(iF.b, {
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2830` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2830) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2830)

```diff
-           }), (0, Ks.jsx)(bs.e, {
+           }), (0, kF.jsx)(eF.b, {
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2837` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2837) · [Before (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2837)

```diff
-               ps(!ds && ss.trim().length >= df.e), ds && (xs(ds), Vs.current.value = "", is())
+               VF(!cF && FF.trim().length >= WK.d), cF && (IF(cF), zF.current.value = "", JF())
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2860` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2860) · [Before (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2860)

```diff
-     var ff = xs(36621);
+     var Fs = IF(36420);
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2869` → after: `L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2869) · [Before (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2869)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2873)

```diff
-       } = (0, Hs.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), Es = (0, ff.e)(), [Ns, ws] = (0, fs.useState)(Jf), Ls = ss => {
+       } = (0, CF.n)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), oF = (0, Fs.g)(), [GF, QF] = (0, KF.useState)(cs), YF = FF => {
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2893` → after: `L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2893) · [Before (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2893)

```diff
-               }), (0, Ks.jsxs)(qs.Z, {
+               }), (0, kF.jsxs)(rF.T, {
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2898` → after: `L2898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2898) · [Before (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2898)

```diff
-                 children: [(0, Ks.jsx)(Xs.e, {
+                 children: [(0, kF.jsx)(iF.b, {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2910` → after: `L2910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2910) · [Before (L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2910)

```diff
-             onChange: ff.d
+             onChange: Fs.c
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2914-L2915` → after: `L2914-L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2914-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2914-L2915) · [Before (L2914-L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2914-L2915)

```diff
-           onChange: ff.d
-         }), Bs && (0, Ks.jsx)(ux.c, {
+           onChange: Fs.c
+         }), sF && (0, kF.jsx)(SK.e, {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2919` → after: `L2919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2919) · [Before (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2919)

```diff
-           onChange: ff.d
+           onChange: Fs.c
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2926` → after: `L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2926) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2926)

```diff
-           onChange: ff.d,
+           onChange: Fs.c,
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2933-L2941` → after: `L2933-L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2933-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2933-L2941) · [Before (L2933-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2933-L2941)

```diff
-     var Gf = xs(10918),
-       Yf = xs(1717),
-       Xf = xs(6790),
-       rf = xs(36630),
-       Ef = xs(5516),
-       qf = xs(2314),
-       Nf = xs(36638),
-       Kf = xs(10999),
-       wf = xs(1152);
+     var Ks = IF(10863),
+       ss = IF(1659),
+       As = IF(6706),
+       us = IF(36422),
+       is = IF(5457),
+       bs = IF(2257),
+       os = IF(36428),
+       rs = IF(10967),
+       Gs = IF(1159);
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2945` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2945) · [Before (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2945)

```diff
-       } = (0, Hs.o)(["clientEscMenuOptions"]), {
+       } = (0, CF.n)(["clientEscMenuOptions"]), {
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2949` → after: `L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2949) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2949)

```diff
-       } = (0, Nd.j)("replayRecorder"), Gs = (0, Nd.h)("connectedGame", (ss => ss.replay)), Xs = (0, Ef.l)(), rs = !1 === (0, ps.g)("canRecordReplays"), Es = !(0, Nf.m)();
+       } = (0, GI.h)("replayRecorder"), AF = (0, GI.d)("connectedGame", (FF => FF.replay)), iF = (0, is.l)(), bF = !1 === (0, VF.e)("canRecordReplays"), oF = !(0, os.h)();
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2972` → after: `L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2972) · [Before (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2972)

```diff
-               children: [(0, Ks.jsxs)(qs.Q, {
+               children: [(0, kF.jsxs)(rF.J, {
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2996` → after: `L2996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L2996) · [Before (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L2996)

```diff
-             children: Kf.c.appCantSave.text
+             children: rs.b.appCantSave.text
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3006` → after: `L3006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3006) · [Before (L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3006)

```diff
-           children: [(0, Ks.jsx)(cs.e, {
+           children: [(0, kF.jsx)(LF.c, {
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3018` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3018) · [Before (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3018)

```diff
-           }), (0, Ks.jsx)(cs.l, {
+           }), (0, kF.jsx)(LF.h, {
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3020-L3022` → after: `L3020-L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3020-L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3020-L3022) · [Before (L3020-L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3020-L3022)

```diff
-             min: wf.i,
-             max: wf.g,
-             step: wf.c,
+             min: Gs.p,
+             max: Gs.l,
+             step: Gs.e,
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3057` → after: `L3057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3057) · [Before (L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3057)

```diff
-               (0, Ef.h)(!0), Hs.c.set({
+               (0, is.k)(!0), CF.c.set({
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3087` → after: `L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3087) · [Before (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3087)

```diff
-     var Vf = xs(4946);
+     var Qs = IF(4852);
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3090` → after: `L3090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3090) · [Before (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3090)

```diff
-       return Promise.all([xs.e(99), xs.e(158), xs.e(156), xs.e(152)]).then((() => xs(44791))).then((ss => ({
+       return Promise.all([IF.e(99), IF.e(158), IF.e(156), IF.e(152)]).then((() => IF(44435))).then((FF => ({
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3100` → after: `L3100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3100) · [Before (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3100)

```diff
-       } = (0, rs.I)();
+       } = (0, bF.F)();
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3106-L3107` → after: `L3106-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3106-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3106-L3107) · [Before (L3106-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3106-L3107)

```diff
-     var pf = xs(1704),
-       uf = xs(849);
+     var Bs = IF(1649),
+       Ss = IF(867);
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3118` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3118) · [Before (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3118)

```diff
-       return (null !== (ds = ss.textContent) && void 0 !== ds ? ds : "").replace(/\s+/g, " ").trim()
+       return (null !== (cF = FF.textContent) && void 0 !== cF ? cF : "").replace(/\s+/g, " ").trim()
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3142` → after: `L3142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3142) · [Before (L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3142)

```diff
-           return vf.has(null !== (ds = null === (xs = ss.parentElement) || void 0 === xs ? void 0 : xs.tagName.toUpperCase()) && void 0 !== ds ? ds : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
+           return Ds.has(null !== (cF = null === (IF = FF.parentElement) || void 0 === IF ? void 0 : IF.tagName.toUpperCase()) && void 0 !== cF ? cF : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3147` → after: `L3147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3147) · [Before (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3147)

```diff
-         const ss = (null !== (xs = Gs.textContent) && void 0 !== xs ? xs : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
+         const FF = (null !== (IF = AF.textContent) && void 0 !== IF ? IF : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3150` → after: `L3150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3150) · [Before (L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3150)

```diff
-           return (null !== (fs = null === (Bs = ss.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Bs ? void 0 : Bs[0]) && void 0 !== fs ? fs : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
+           return (null !== (KF = null === (sF = FF.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === sF ? void 0 : sF[0]) && void 0 !== KF ? KF : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3158` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3158) · [Before (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3158)

```diff
-       return `${(Hf(ss.toLowerCase())||"none").slice(0,Math.max(23,uf.bb-1-xs.length))}:${xs}`.slice(0, uf.bb)
+       return `${(es(FF.toLowerCase())||"none").slice(0,Math.max(23,Ss.U-1-IF.length))}:${IF}`.slice(0, Ss.U)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3166-L3167` → after: `L3166-L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3166-L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3166-L3167) · [Before (L3166-L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3166-L3167)

```diff
-     function Zf(ss, ds) {
-       return `${yf(ss,1)}x${yf(ds,1)}`
+     function as(FF, cF) {
+       return `${xs(FF,1)}x${xs(cF,1)}`
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3171` → after: `L3171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3171) · [Before (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3171)

```diff
-       return `${Zf(ss,ds)}+${yf(xs,1)}+${yf(fs,1)}`
+       return `${as(FF,cF)}+${xs(IF,1)}+${xs(KF,1)}`
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3176` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3176) · [Before (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3176)

```diff
-       const xs = [`inner ${Zf(window.innerWidth,window.innerHeight)}`, `screen ${Zf(window.screen.width,window.screen.height)}`],
+       const IF = [`inner ${as(window.innerWidth,window.innerHeight)}`, `screen ${as(window.screen.width,window.screen.height)}`],
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3178` → after: `L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3178) · [Before (L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3178)

```diff
-       fs && xs.push(`visual ${Cf(fs.width,fs.height,fs.offsetLeft,fs.offsetTop)}@${yf(fs.scale,2)}`), xs.push(`dpr ${yf(window.devicePixelRatio,2)}`, "fullscreen " + ((0, qd.r)() ? "yes" : "no"));
+       KF && IF.push(`visual ${qs(KF.width,KF.height,KF.offsetLeft,KF.offsetTop)}@${xs(KF.scale,2)}`), IF.push(`dpr ${xs(window.devicePixelRatio,2)}`, "fullscreen " + ((0, rI.q)() ? "yes" : "no"));
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3180-L3181` → after: `L3180-L3181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3180-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3180-L3181) · [Before (L3180-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3180-L3181)

```diff
-       Bs && xs.push(`orientation ${Bs}`);
-       const Gs = null !== (ds = document.getElementById("wasm-game-canvas")) && void 0 !== ds ? ds : document.getElementById("noa-canvas");
+       sF && IF.push(`orientation ${sF}`);
+       const AF = null !== (cF = document.getElementById("wasm-game-canvas")) && void 0 !== cF ? cF : document.getElementById("noa-canvas");
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3185` → after: `L3185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3185) · [Before (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3185)

```diff
-         xs.push(`canvas ${Cf(ss.width,ss.height,ss.left,ss.top)}${ds}`)
+         IF.push(`canvas ${qs(FF.width,FF.height,FF.left,FF.top)}${cF}`)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3192` → after: `L3192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3192) · [Before (L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3192)

```diff
-       of = ["idea", "balance", "like", "dislike", "other"],
+       ys = ["idea", "balance", "like", "dislike", "other"],
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3195` → after: `L3195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3195) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3195)

```diff
-         feedback: of
+         feedback: ys
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3211-L3212` → after: `L3211-L3212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3211-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3211-L3212) · [Before (L3211-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3211-L3212)

```diff
-     var Mf = xs(36647),
-       tf = xs(1446);
+     var ns = IF(36433),
+       Zs = IF(1413);
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3218` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3218) · [Before (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3218)

```diff
-       return (new TextEncoder).encode(null !== (ds = JSON.stringify(ss)) && void 0 !== ds ? ds : "").length
+       return (new TextEncoder).encode(null !== (cF = JSON.stringify(FF)) && void 0 !== cF ? cF : "").length
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3224` → after: `L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3224) · [Before (L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3224)

```diff
-           const xs = null !== (ss = null === (ds = Zs.userContextManager.peekCurrentUserContext()) || void 0 === ds ? void 0 : ds.getMetricsCookies()) && void 0 !== ss ? ss : null;
+           const IF = null !== (FF = null === (cF = TF.userContextManager.peekCurrentUserContext()) || void 0 === cF ? void 0 : cF.getMetricsCookies()) && void 0 !== FF ? FF : null;
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3241-L3246` → after: `L3241-L3246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3241-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3241-L3246) · [Before (L3241-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3241-L3246)

```diff
-       xJ = xs(439),
-       fJ = xs(1816),
-       JJ = xs(2037),
-       BJ = xs(4738),
-       GJ = xs(1621),
-       YJ = xs(1040);
+       vs = IF(432),
+       FA = IF(1747),
+       cA = IF(1967),
+       IA = IF(4689),
+       KA = IF(1582),
+       sA = IF(1062);
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3260-L3262` → after: `L3260-L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3260-L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3260-L3262) · [Before (L3260-L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3260-L3262)

```diff
-     var rJ = xs(1034),
-       EJ = xs(1625),
-       qJ = xs(2176);
+     var uA = IF(1048),
+       iA = IF(1584),
+       bA = IF(2090);
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3265` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3265) · [Before (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3265)

```diff
-         fs = (0, YJ.f)(),
+         KF = (0, sA.g)(),
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3267-L3268` → after: `L3267-L3268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3267-L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3267-L3268) · [Before (L3267-L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3267-L3268)

```diff
-           build: "" === fs ? String(dJ.b) : `${dJ.b}+${fs}`,
-           client: dx.r.client,
+           build: "" === KF ? String(Ws.e) : `${Ws.e}+${KF}`,
+           client: WI.t.client,
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3275` → after: `L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3275) · [Before (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3275)

```diff
-       const Ys = (0, fJ.c)().route.slice(0, ds.routeLength);
+       const uF = (0, FA.b)().route.slice(0, cF.routeLength);
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3278` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3278) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3278)

```diff
-         return null !== (ss = zf) && void 0 !== ss ? ss : Af()
+         return null !== (FF = Ts) && void 0 !== FF ? FF : Ps()
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3280` → after: `L3280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3280) · [Before (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3280)

```diff
-       const Xs = (0, BJ.l)();
+       const iF = (0, IA.h)();
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3287` → after: `L3287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3287) · [Before (L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3287)

```diff
-         const ss = [rs.appVersion, "" === rs.build ? "" : `(${rs.build})`].filter(Boolean).join(" ");
+         const FF = [bF.appVersion, "" === bF.build ? "" : `(${bF.build})`].filter(Boolean).join(" ");
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3292` → after: `L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3292) · [Before (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3292)

```diff
-       const qs = (0, GJ.d)();
+       const rF = (0, KA.e)();
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3294` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3294) · [Before (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3294)

```diff
-         Bs.game = qs.gameNameWithVariation, null !== qs.lobbyName && (Bs.lobby = (0, xJ.G)(qs.lobbyName) ? String(qs.lobbyName) : "private");
+         sF.game = rF.gameNameWithVariation, null !== rF.lobbyName && (sF.lobby = (0, vs.J)(rF.lobbyName) ? String(rF.lobbyName) : "private");
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3306` → after: `L3306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3306) · [Before (L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3306)

```diff
-         return (0, qJ.p)().slice(-Pf.recentErrors).map((ds => {
+         return (0, bA.l)().slice(-hs.recentErrors).map((cF => {
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3327` → after: `L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3327) · [Before (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3327)

```diff
-           const ds = await xs.e(38).then((() => xs(36413)));
+           const cF = await IF.e(38).then((() => IF(36188)));
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3335-L3336` → after: `L3335-L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3335-L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3335-L3336) · [Before (L3335-L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3335-L3336)

```diff
-     var KJ = xs(961),
-       wJ = xs(1580);
+     var rA = IF(975),
+       GA = IF(1544);
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3356` → after: `L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3356) · [Before (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3356)

```diff
-       return null !== FJ || null !== LJ || performance.now() < iJ || (FJ = (0, wJ.g)(KJ.s).catch((ss => (console.warn("The player reports flag couldn't be read", ss), null))).then((ss => {
+       return null !== YA || null !== kA || performance.now() < zA || (YA = (0, GA.i)(rA.p).catch((FF => (console.warn("The player reports flag couldn't be read", FF), null))).then((FF => {
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3405` → after: `L3405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3405) · [Before (L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3405)

```diff
-                 signal: (0, tf.v)(Mf.s + (0, Mf.t)(ds.size))
+                 signal: (0, Zs.A)(ns.s + (0, ns.v)(cF.size))
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3408` → after: `L3408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3408) · [Before (L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3408)

```diff
-             return fs || console.warn(`A player report attachment's upload was answered ${xs.status}`), fs
+             return KF || console.warn(`A player report attachment's upload was answered ${IF.status}`), KF
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3417` → after: `L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3417) · [Before (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3417)

```diff
-       if (!(ss instanceof sj.e)) return {
+       if (!(FF instanceof WF.d)) return {
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3455` → after: `L3455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3455) · [Before (L3455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3455)

```diff
-       return (0, Zs.postJsonWithMetricsCookiesAndJsonResponse)(`${kj.clientSideServerUrls.indexUrl}/index/player-report/submit`, ss, {
+       return (0, TF.postJsonWithMetricsCookiesAndJsonResponse)(`${nc.clientSideServerUrls.indexUrl}/index/player-report/submit`, FF, {
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3517` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3517) · [Before (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3517)

```diff
-               if (!(xs instanceof sj.e) || 413 !== xs.httpCode || JSON.stringify(fs) === JSON.stringify(ds)) throw xs;
+               if (!(IF instanceof WF.d) || 413 !== IF.httpCode || JSON.stringify(KF) === JSON.stringify(cF)) throw IF;
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3539-L3540` → after: `L3539-L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3539-L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3539-L3540) · [Before (L3539-L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3539-L3540)

```diff
-     var HJ = xs(1644),
-       vJ = xs(4846);
+     var DA = IF(1598),
+       LA = IF(4794);
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3558` → after: `L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3558) · [Before (L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3558)

```diff
-       return null === ds ? null : null !== (ss = ds.signedInAccountId()) && void 0 !== ss ? ss : "guest"
+       return null === cF ? null : null !== (FF = cF.signedInAccountId()) && void 0 !== FF ? FF : "guest"
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3569` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3569) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3569)

```diff
-         owner: null !== ss && void 0 !== ss ? ss : yJ,
+         owner: null !== FF && void 0 !== FF ? FF : aA,
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3582` → after: `L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3582) · [Before (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3582)

```diff
-       }(ss) ? UJ : ss, yJ = null !== ds && void 0 !== ds ? ds : CJ()
+       }(FF) ? CA : FF, aA = null !== cF && void 0 !== cF ? cF : PA()
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3649` → after: `L3649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3649) · [Before (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3649)

```diff
-     var DJ = xs(5027);
+     var wA = IF(4950);
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3663` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3663) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3663)

```diff
-       return void 0 === fs ? ss : new File([ss], ss.name, {
+       return void 0 === KF ? FF : new File([FF], FF.name, {
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3682` → after: `L3682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3682) · [Before (L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3682)

```diff
-       } = (0, rs.I)(), Es = (0, fs.useRef)(null), [Ns, ws] = (0, fs.useState)(null), Ls = MJ(Bs);
+       } = (0, bF.F)(), oF = (0, KF.useRef)(null), [GF, QF] = (0, KF.useState)(null), YF = ZA(sF);
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3698` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3698) · [Before (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3698)

```diff
-               const Gs = Array.from(null !== (fs = ss.target.files) && void 0 !== fs ? fs : []);
+               const AF = Array.from(null !== (KF = FF.target.files) && void 0 !== KF ? KF : []);
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3734` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3734) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3734)

```diff
-                 children: (Bs = ss.size, Bs >= PJ ? `${(Bs/PJ).toFixed(1)} MB` : `${Math.max(1,Math.round(Bs/1024))} KB`)
+                 children: (sF = FF.size, sF >= mA ? `${(sF/mA).toFixed(1)} MB` : `${Math.max(1,Math.round(sF/1024))} KB`)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3744` → after: `L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3744) · [Before (L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3744)

```diff
-                 children: (0, Ks.jsx)(Xs.e, {
+                 children: (0, kF.jsx)(iF.b, {
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3748` → after: `L3748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3748) · [Before (L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3748)

```diff
-             }, `${fs}:${ss.name}`);
+             }, `${KF}:${FF.name}`);
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3769` → after: `L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3769) · [Before (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3769)

```diff
-       } = (0, rs.I)(), {
+       } = (0, bF.F)(), {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3771` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3771) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3771)

```diff
-       } = (0, Hs.o)(["gameState"]), Gs = RJ(), [Ys] = (0, fs.useState)(zJ), {
+       } = (0, CF.n)(["gameState"]), AF = RA(), [uF] = (0, KF.useState)(dA), {
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3790` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3790) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3790)

```diff
-         as = "inGame" !== Bs,
+         lF = "inGame" !== sF,
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3805` → after: `L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3805) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3805)

```diff
-               ...as && "" !== ss ? {
+               ...lF && "" !== FF ? {
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3820` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3820) · [Before (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3820)

```diff
-           if (!0 === Bs.ok) return ZJ++, AJ(TJ, fs) && lJ(), Hd.g.showMessage({
+           if (!0 === sF.ok) return qA++, TA(xA, KF) && yA(), LI.j.showMessage({
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3828` → after: `L3828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3828) · [Before (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3828)

```diff
-             return void Hd.g.showMessage({
+             return void LI.j.showMessage({
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3848` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3848) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3848)

```diff
-         }))) : of.map((ss => ({
+         }))) : ys.map((FF => ({
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3852` → after: `L3852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/100.js#L3852) · [Before (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/100.js#L3852)

```diff
-       return (0, Ks.jsxs)(HJ.h, {
+       return (0, kF.jsxs)(DA.f, {
```
