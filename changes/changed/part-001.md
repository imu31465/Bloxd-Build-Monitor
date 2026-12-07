# Changed — Bundle Modifications Report (Part 001 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `1 / 82` (**382** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/css/112.css` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/css/112.css` (552 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a)

#### 1. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1-L2` → after: `L1-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1-L7) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1-L2)

```diff
- html {
-   --touch-hotbar-right-reserve: calc(19.5rem + var(--hud-inset-right) + 4px)
+ .StudioGamePage {
+   display: flex;
+   flex-direction: column;
+   margin: 0 auto;
+   max-width: 60rem;
+   padding-bottom: 4rem;
+   position: relative
```

#### 2. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L5-L7` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L10-L12) · [Before (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L5-L7)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html {
-     --touch-hotbar-right-reserve: calc(19.125rem + var(--hud-inset-right) + max(2.25rem, 18px))
+ @media(min-width:1201px) {
+   .StudioGamePage {
+     max-width: 80rem
```

#### 3. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L11-L14` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L16-L17) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L11-L14)

```diff
- @property --touch-hotbar-ends-spare {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .StudioGamePage .SchematicPage .SchematicPageBody {
+   padding: 2rem
```

#### 4. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L17-L20` → after: `L20-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L20-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L20-L27) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L17-L20)

```diff
- @property --touch-hotbar-row-reach {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .StudioGamePage .StudioGamePageCentredMessage {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   font-size: 2rem;
+   gap: .75rem;
+   justify-content: center;
+   min-height: 50vh
```

#### 5. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L23-L24` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L30-L32) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L23-L24)

```diff
- html.TouchHotbar {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--h … [truncated]
+ .StudioGamePage .StudioGamePageCentredMessage.StudioGamePageError .svg-inline--fa {
+   color: #ffb914;
+   font-size: 3rem
```

#### 6. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L27-L30` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L35-L36) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L27-L30)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5 … [truncated]
-   }
+ .StudioGamePage .StudioGamePageCentredMessage.StudioGamePageError div {
+   font-size: 1.25rem
```

#### 7. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L33-L34` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L39-L50) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L33-L34)

```diff
- html.TouchHotbarKeysAbove {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--to … [truncated]
+ .StudioGamePage .StudioGamePageHeader {
+   align-items: stretch;
+   background-color: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-sizing: border-box;
+   display: flex;
+   flex-wrap: wrap;
+   gap: 1.25rem;
+   margin-bottom: 1.5rem;
+   padding: 1rem;
+   width: 100%
```

#### 8. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L37-L40` → after: `L53-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L53-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L53-L59) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L37-L40)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbarKeysAbove {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (0 … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageThumbnail {
+   aspect-ratio: 3/2;
+   border-radius: 0;
+   flex-shrink: 0;
+   height: 8rem;
+   overflow: hidden;
+   position: relative
```

#### 9. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L43-L46` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L62-L65) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L43-L46)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10)), min(4.75rem, … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageThumbnail .StudioGamePageThumbnailImage {
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 10. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L49-L56` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L68-L73) · [Before (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L49-L56)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (0px)) / 10)), min(4.75rem, calc(calc(100v … [truncated]
-   }
- 
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (0px)) / 10)), min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo {
+   display: flex;
+   flex: 1 1 20rem;
+   flex-direction: column;
+   gap: .4rem;
+   min-width: 0
```

#### 11. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L59-L62` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L76-L80) · [Before (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L59-L62)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10) + calc(4.4rem + 2px + 0.5rem))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 12. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L65-L67` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L83-L89) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L65-L67)

```diff
- html.TouchHotbar {
-   --hotbar-ends-width: calc((clamp(40px, 5.5rem, 52px) + 0.3rem)*2);
-   --touch-hotbar-default-width: calc(10*min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - calc(7.8rem + 24px) - (var(--hotbar-ends-width))) / 10)), min(4.75rem, (100vw  … [truncated]
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageTitleGroup {
+   align-items: center;
+   display: flex;
+   flex: 1 1 12rem;
+   flex-wrap: wrap;
+   gap: .75rem;
+   min-width: 0
```

#### 13. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L70-L73` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L92-L95) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L70-L73)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-default-width: calc(10*min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (var(--hotbar-ends-width))) / 10)), min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-r … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageTitle {
+   font-size: 1.75rem;
+   margin: 0;
+   word-break: break-word
```

#### 14. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L76-L77` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L98-L107) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L76-L77)

```diff
- html.TouchHotbar.TouchHotbarKeysAbove {
-   --hotbar-ends-width: 0px
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu {
+   align-items: center;
+   background-color: #394980;
+   color: #f2f2f2;
+   display: flex;
+   flex-shrink: 0;
+   font-size: .85rem;
+   font-weight: 800;
+   gap: .4rem;
+   padding: .15rem .6rem
```

#### 15. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L80-L81` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L110-L114) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L80-L81)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch- … [truncated]
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu .StudioGamePageLiveCcuDot {
+   animation: StudioGamePageLiveCcuPulse 1.6s ease-in-out infinite;
+   background-color: #1dd06d;
+   height: .45rem;
+   width: .45rem
```

#### 16. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L84-L87` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L117-L118) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L84-L87)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (0px)) … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu.StudioGamePageLiveCcuUnknown {
+   color: #cfcfcf
```

#### 17. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L90-L93` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L121-L123) · [Before (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L90-L93)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10)), min(4.75rem, (ca … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu.StudioGamePageLiveCcuUnknown .StudioGamePageLiveCcuDot {
+   animation: none;
+   background-color: #838383
```

#### 18. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L96-L97` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L126-L132) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L96-L97)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-bars-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 2px)
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips {
+   align-items: flex-end;
+   display: flex;
+   flex-direction: column;
+   flex-shrink: 0;
+   gap: .3rem;
+   margin-left: auto
```

#### 19. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L100-L103` → after: `L135-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L135-L141) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L100-L103)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove body {
-     --touch-hotbar-keys-above-reach: calc(var(--touch-hotbar-slots-top) + 160px + clamp(40px, 5.5rem, 52px))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip {
+   background-color: #394980;
+   color: #cfcfcf;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .15rem .6rem;
+   text-transform: uppercase
```

#### 20. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L106-L108` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L144-L146) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L106-L108)

```diff
- html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
- html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-   --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 4px + 1.9rem + clamp(40px, 5.5rem, 52px))
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip.StudioGamePageStatusChipPublished {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
```

#### 21. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L111-L116` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L149-L151) · [Before (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L111-L116)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
-   html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-     --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 6px + clamp(40px, 5.5rem, 52px))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip.StudioGamePageStatusChipTakenDown {
+   background-color: hsla(0, 96%, 69%, .15);
+   color: #ff8a80
```

#### 22. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L119-L120` → after: `L154-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L154-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L154-L166) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L119-L120)

```diff
- :root {
-   --touch-hotbar-ends-spare: calc(min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - calc(7.8rem + 24px) - (calc(2 * (clamp(40px, 5.5rem, 52px) + 0.3rem)))) / 10)), min( … [truncated]
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip {
+   align-items: center;
+   background-color: hsla(0, 96%, 69%, .15);
+   border: none;
+   color: #ff8a80;
+   cursor: pointer;
+   display: flex;
+   font-family: inherit;
+   font-size: .8em;
+   font-weight: 800;
+   gap: .35rem;
+   padding: .15rem .6rem;
+   text-transform: uppercase
```

#### 23. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L123-L126` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L169-L171) · [Before (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L123-L126)

```diff
- @media(orientation:portrait) {
-   :root {
-     --touch-hotbar-ends-spare: calc(min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (calc(2 * (clamp(40px, 5.5rem, 52px) + 0.3rem)))) / 10)), min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - v … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip.StudioGamePageApprovalChipPassed {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
```

#### 24. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L129-L131` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L174-L176) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L129-L131)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   :root {
-     --touch-hotbar-ends-spare: -1px
+ @media(hover:hover) {
+   .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip:hover {
+     filter: brightness(1.2)
```

#### 25. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L135-L140` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L180-L181) · [Before (L135-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L135-L140)

```diff
- html.TouchHotbar .BottomMiddleElements {
-   --hotbar-slot: min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - calc(7.8rem + 24px) - (var(--hotbar-ends-width)))/10)), min(4.75rem, (100vw - calc(158px + var(--notc … [truncated]
-   --hotbar-slots-width: calc(var(--hotbar-slot)*10 + 1.8rem);
-   left: calc((158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left) - var(--touch-hotbar-right-reserve) + var(--hud-inset-right) - var(--hud-inset-left))/2 - .75rem + var(--hud-hotbar-dx, 0)*100vw);
-   position: relative;
-   top: calc(var(--hud-hotbar-dy, 0)*var(--hud-viewport-height))
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip.pad-focused {
+   filter: brightness(1.2)
```

#### 26. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L143-L146` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L184-L186) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L143-L146)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(4.75rem, calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 9.3rem - 24px - var(--hotbar-ends-width))/10)), min(4.75rem, calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 9.3rem - 24px - var(--hotbar-ends-width))/10) … [truncated]
-     left: calc(-.75rem + var(--hud-hotbar-dx, 0)*100vw)
+ @media(hover:none) {
+   .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip:active {
+     filter: brightness(1.2)
```

#### 27. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L150-L153` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L190-L195) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L150-L153)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem)/10)), min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem)/10) * var(--hud-hotbar-scale, 1)), (calc(100vw -  … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .9rem;
+   gap: .25rem .6rem
```

#### 28. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L156-L157` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L198-L201) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L156-L157)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove) .BottomMiddleElements {
-   min-height: calc(clamp(40px, 5.5rem, 52px) + max(0px, 12px - var(--hud-inset-bottom)))
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta>*+:before {
+   content: "•";
+   margin-right: .6rem;
+   opacity: .35
```

#### 29. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L160-L164` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L204-L206) · [Before (L160-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L160-L164)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements {
-     --hotbar-keys-reach: calc(clamp(40px, 5.5rem, 52px)*2 + 14px);
-     padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageCategory {
+   color: #cfcfcf
+ }
```

#### 30. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L166-L168` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L208-L211) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L166-L168)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements>.BottomScreenMessage {
-     margin-bottom: clamp(40px, 5.5rem, 52px)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageCategory span {
+   color: #fff;
+   font-weight: 800
+ }
```

#### 31. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L170-L173` → after: `L213-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L213-L216) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L170-L173)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen),
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) {
-     --hotbar-keys-reach: calc(var(--touch-keys-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*2 + 14px)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePagePublishedAt,
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageUpdatedAt {
+   color: #cfcfcf
+ }
```

#### 32. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L175-L178` → after: `L218-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L218-L222) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L175-L178)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys,
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys {
-     left: calc(3rem + 12px + var(--touch-keys-above-shift, 0px))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageFavourites {
+   align-items: center;
+   display: flex;
+   font-weight: 800
+ }
```

#### 33. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L180-L182` → after: `L224-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L224-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L224-L227) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L180-L182)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) {
-     padding-top: calc(calc(clamp(40px, 5.5rem, 52px) * max(1, var(--hud-inventory-scale, 1) * max(var(--hud-shop-scale, 1), var(--hud-bag-scale, 1)))) + 4px + .5rem)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageFavourites .svg-inline--fa {
+   color: #fc6464;
+   margin-right: .35rem
+ }
```

#### 34. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L184-L186` → after: `L229-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L229-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L229-L236) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L184-L186)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: calc(calc(clamp(40px, 5.5rem, 52px) * max(1, var(--hud-inventory-scale, 1) * max(var(--hud-shop-scale, 1), var(--hud-bag-scale, 1)))) + 8px)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   margin-top: auto;
+   padding-top: .5rem
+ }
```

#### 35. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L188-L191` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L238-L239) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L188-L191)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) .HotBarContainer.Touch .TouchInventoryKeys,
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) .HotBarContainer.Touch .TouchInventoryKeys.NoAuraBar {
-     bottom: calc(100% + var(--touch-keys-above-rise, 0px))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderActions .ButtonBody {
+   padding: .5rem 1rem
```

#### 36. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L194-L195` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L242-L246) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L194-L195)

```diff
- .BottomMiddleElements.TouchInventoryOpen {
-   z-index: 16
+ .StudioGamePage .StudioGamePageTabs {
+   display: flex;
+   font-size: 1.6rem;
+   gap: 1rem;
+   padding-left: 1rem
```

#### 37. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L198-L203` → after: `L249-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L249-L254) · [Before (L198-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L198-L203)

```diff
- .BottomMiddleElements.TouchInventoryOpen .HotBarRow>:not(.HotBarContainer),
- .BottomMiddleElements.TouchInventoryOpen .SelectedItemName,
- .BottomMiddleElements.TouchInventoryOpen>:not(.HotBarRow, .BottomScreenStatBarList, .AuraBarWrapper),
- .HotBarContainer.Touch.PopupOpen .HotBarArrow,
- .HotBarContainer.Touch.PopupOpen .TouchInventoryKeys {
-   visibility: hidden
+ .StudioGamePage .StudioGamePageContent {
+   background-color: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-sizing: border-box;
+   width: 100%
```

#### 38. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L206-L207` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L257-L258) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L206-L207)

```diff
- .HotBarContainer.Touch {
-   margin-bottom: max(0px, 12px - var(--hud-inset-bottom))
+ .StudioGamePage .StudioGamePageAi {
+   padding: 2rem 2rem 0
```

#### 39. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L210-L214` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L261-L262) · [Before (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L210-L214)

```diff
- .HotBarContainer.Touch .HotBar {
-   align-items: center;
-   gap: 12px;
-   height: auto;
-   width: auto
+ .StudioGamePage .StudioGamePageAiHidden {
+   display: none
```

#### 40. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L217-L220` → after: `L265-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L265-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L265-L274) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L217-L220)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem {
-   height: calc(var(--hotbar-slot, 4.75rem) - .5rem);
-   transition: transform .12s;
-   width: calc(var(--hotbar-slot, 4.75rem) - .5rem)
+ @keyframes StudioGamePageLiveCcuPulse {
+ 
+   0%,
+   to {
+     opacity: 1
+   }
+ 
+   50% {
+     opacity: .25
+   }
```

#### 41. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L223-L227` → after: `L277-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L277-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L277-L281) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L223-L227)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected {
-   contain: size layout style;
-   transform: scale(1.1);
-   transform-origin: 50% 100%;
-   z-index: 1
+ .StudioOpenedStat {
+   animation: StudioOpenedStatFlash 1.5s ease-out;
+   outline: .2rem solid transparent;
+   outline-offset: .3rem;
+   scroll-margin-top: 1rem
```

#### 42. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L230-L235` → after: `L284-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L284-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L284-L288) · [Before (L230-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L230-L235)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before {
-   background: linear-gradient(#f5c542, #f5c542) 0 0/9px 3px no-repeat, linear-gradient(#f5c542, #f5c542) 0 0/3px 9px no-repeat, linear-gradient(#f5c542, #f5c542) 100% 0/9px 3px no-repeat, linear-gradient(#f5c542, #f5c542) 100% 0/3px 9px no-repeat, linear-gradient(#f5c542, #f5c542 … [truncated]
-   content: "";
-   inset: calc(-.25rem - 4px);
-   pointer-events: none;
-   position: absolute
+ @media(prefers-reduced-motion:reduce) {
+   .StudioOpenedStat {
+     animation: none;
+     outline-color: #ffb914
+   }
```

#### 43. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L238-L242` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L291-L295) · [Before (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L238-L242)

```diff
- @media(forced-colors:active) {
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before {
-     background: linear-gradient(Highlight, Highlight) 0 0/9px 3px no-repeat, linear-gradient(Highlight, Highlight) 0 0/3px 9px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/9px 3px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/3px 9px no-repeat, linear-gradien … [truncated]
-     color: CanvasText;
-     forced-color-adjust: none
+ @keyframes StudioOpenedStatFlash {
+ 
+   0%,
+   40% {
+     outline-color: #ffb914
```

#### 44. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L245-L246` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L298-L299) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L245-L246)

```diff
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before>* {
-     forced-color-adjust: auto
+   to {
+     outline-color: transparent
```

#### 45. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L250-L256` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L303-L304) · [Before (L250-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L250-L256)

```diff
- .HotBarContainer.Touch .HotBarArrow {
-   align-items: center;
-   background-color: var(--hud-key-face, rgba(60, 75, 104, .72));
-   border: 2px solid #0f0f0f;
-   box-shadow: inset 0 1.5px 0 var(--hud-key-bevel, #586e99), 0 3px 0 #1a1f2e;
-   box-sizing: border-box;
-   color: #fff;
+ .StudioTakedownBanner {
+   align-items: flex-start;
```

#### 46. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L259-L261` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L307) · [Before (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L259-L261)

```diff
-   justify-content: center;
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
+   gap: .4rem
```

#### 47. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L264-L266` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L310-L311) · [Before (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L264-L266)

```diff
- .HotBarContainer.Touch .HotBarArrow .svg-inline--fa,
- .HotBarContainer.Touch .HotBarArrow.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioTakedownBanner .StudioTakedownBannerTitle {
+   font-weight: 800
```

#### 48. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L269-L274` → after: `L314-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L314-L319) · [Before (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L269-L274)

```diff
- .HotBarContainer.Touch .HotBarArrow .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .HotBarArrow.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StudioTakedownBanner .StudioTakedownBannerReview {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   width: 100%
```

#### 49. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L277-L280` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L322-L324) · [Before (L277-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L277-L280)

```diff
- .HotBarContainer.Touch .HotBarArrow[data-pressing] {
-   background-color: var(--hud-key-pressed, rgba(75, 94, 130, .72));
-   box-shadow: inset 0 1.5px 0 var(--hud-key-bevel, #586e99), 0 1px 0 #1a1f2e;
-   transform: translateY(2px)
+ .StudioTakedownBanner .StudioTakedownBannerReview textarea {
+   box-sizing: border-box;
+   width: 100%
```

#### 50. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L283-L287` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L327-L328) · [Before (L283-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L283-L287)

```diff
- .HotBarContainer.Touch .HotBarArrow {
-   font-size: 2rem;
-   height: var(--hotbar-slot, 4.75rem);
-   position: relative;
-   width: 3rem
+ .StudioTakedownBanner .StudioTakedownBannerError {
+   color: #ff8a80
```

#### 51. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L290-L291` → after: `L331-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L331-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L331-L334) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L290-L291)

```diff
- .HotBarContainer.Touch .HotBarArrow[data-pressing] {
-   transition: none
+ .StudioMetricsTab {
+   display: flex;
+   flex-direction: column;
+   gap: 0
```

#### 52. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L294-L295` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L337-L340) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L294-L295)

```diff
- .HotBarContainer.Touch .HotBarArrow[data-pressing] .ScaleOnHover {
-   color: var(--hud-key-lit, #ffb914)
+ .StudioMetricsTab .StudioMetricsSection {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 53. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L298-L299` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L343-L347) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L298-L299)

```diff
- .HotBarContainer.Touch .HotBarArrow {
-   --arrow-outer-reach: 6px
+ .StudioMetricsTab .StudioMetricsSection .StudioMetricsSectionTitle {
+   color: #f2f2f2;
+   font-size: 1.4rem;
+   font-weight: 800;
+   margin: 0
```

#### 54. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L302-L308` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L350-L353) · [Before (L302-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L302-L308)

```diff
- .HotBarContainer.Touch .HotBarArrow>.UiItemIcon {
-   align-items: center;
-   box-sizing: border-box;
-   display: flex;
-   inset-block: calc(-1*max(6px, (44px - var(--hotbar-slot, 4.75rem))/2) - 2px);
-   justify-content: center;
-   position: absolute
+ .StudioMetricsTab .StudioMetricsSection .StudioMetricsSectionNote {
+   color: #cfcfcf;
+   font-size: .9rem;
+   margin: 0
```

#### 55. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L311-L314` → after: `L356-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L356-L360) · [Before (L311-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L311-L314)

```diff
- .HotBarContainer.Touch .HotBarArrow.Previous>.UiItemIcon {
-   left: calc((var(--arrow-outer-reach) + 2px)*-1);
-   padding: 0 6px 0 var(--arrow-outer-reach);
-   right: -8px
+ .StudioMetricsTab .StudioMetricsTabBody {
+   display: flex;
+   flex-direction: column;
+   gap: 2.5rem;
+   padding: 2rem
```

#### 56. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L317-L320` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L363-L367) · [Before (L317-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L317-L320)

```diff
- .HotBarContainer.Touch .HotBarArrow.Next>.UiItemIcon {
-   left: -8px;
-   padding: 0 var(--arrow-outer-reach) 0 6px;
-   right: calc((var(--arrow-outer-reach) + 2px)*-1)
+ .StudioMetricsTab .StudioMetricsGrid {
+   grid-gap: 1rem;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(auto-fill, minmax(min(14rem, 100%), 1fr))
```

#### 57. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L323-L326` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L370-L373) · [Before (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L323-L326)

```diff
- html.TouchHotbarKeysAbove .HotBarContainer.Touch .HotBarArrow,
- html:not(.TouchHotbarHasBag) .HotBarContainer.Touch .HotBarArrow.Next,
- html:not(.TouchHotbarHasShop) .HotBarContainer.Touch .HotBarArrow.Previous {
-   --arrow-outer-reach: 14px
+ @media(min-width:1201px) {
+   .StudioMetricsTab .StudioMetricsGrid {
+     grid-template-columns: repeat(3, 1fr)
+   }
```

#### 58. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L329-L332` → after: `L376-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L376-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L376-L381) · [Before (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L329-L332)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .HotBarContainer.Touch .HotBarArrow {
-     display: none
-   }
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard {
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   display: flex;
+   flex-direction: column
```

#### 59. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L335-L337` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L384-L385) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L335-L337)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --key-gap-reach: 0.15rem;
-   align-items: flex-end;
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody {
+   align-items: center;
```

#### 60. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L339-L342` → after: `L387-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L387-L390) · [Before (L339-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L339-L342)

```diff
-   inset: auto calc(var(--locked-ends-shift, 0px) - clamp(40px, 5.5rem, 52px) - .3rem) 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 1
+   flex-grow: 1;
+   gap: .75rem;
+   min-width: 0;
+   padding: 1rem
```

#### 61. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L345-L349` → after: `L393-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L393-L396) · [Before (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L345-L349)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey {
-   --own-gap-reach: calc(var(--key-gap-reach)/var(--key-scale, 1));
-   font-size: calc(clamp(40px, 5.5rem, 52px)*.5);
-   height: clamp(40px, 5.5rem, 52px);
-   width: clamp(40px, 5.5rem, 52px)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardIcon {
+   color: #ffb914;
+   flex-shrink: 0;
+   font-size: 1.5rem
```

#### 62. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L352-L358` → after: `L399-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L399-L406) · [Before (L352-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L352-L358)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey>.UiItemIcon {
-   align-items: center;
-   align-self: stretch;
-   display: flex;
-   flex: 1 1;
-   justify-content: center;
-   margin: -2px
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardIconImage {
+   -ms-interpolation-mode: nearest-neighbor;
+   height: 2.4rem;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   width: 2.4rem
```

#### 63. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L361-L367` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L409) · [Before (L361-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L361-L367)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey {
-   align-items: center;
-   background-color: #ffb914;
-   border: 2px solid #0f0f0f;
-   box-shadow: inset 0 1.5px 0 #ffd060, 0 3px 0 #1a1f2e;
-   box-sizing: border-box;
-   color: #fff;
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText {
```

#### 64. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L370-L372` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L412) · [Before (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L370-L372)

```diff
-   justify-content: center;
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
+   min-width: 0
```

#### 65. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L375-L377` → after: `L415-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L415-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L415-L420) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L375-L377)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardLabel {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-size: .85rem;
+   gap: .35rem
```

#### 66. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L380-L385` → after: `L423-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L423-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L423-L428) · [Before (L380-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L380-L385)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardValue {
+   font-size: 1.3rem;
+   font-weight: 800;
+   line-height: 1.3;
+   min-height: 1.3em;
+   word-break: break-word
```

#### 67. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L388-L391` → after: `L431-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L431-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L431-L438) · [Before (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L388-L391)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   background-color: #ffc53d;
-   box-shadow: inset 0 1.5px 0 #ffd060, 0 1px 0 #1a1f2e;
-   transform: translateY(2px)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-size: .75rem;
+   gap: .25rem;
+   line-height: 1.3;
+   min-height: 1.3em
```

#### 68. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L394-L396` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L441-L442) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L394-L396)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey>.UiItemIcon {
-   margin-right: calc(var(--own-gap-reach)*-1 - 2px);
-   padding-right: var(--own-gap-reach)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange.StudioMetricCardChangeUp {
+   color: #1dd06d
```

#### 69. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L399-L400` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L445-L446) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L399-L400)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   transition: none
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange.StudioMetricCardChangeDown {
+   color: #ff8a80
```

#### 70. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L403-L411` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L449) · [Before (L403-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L403-L411)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] .ScaleOnHover {
-   color: #fff
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.ShopKeyGlow {
-   animation: shopKeyGlow 1.4s ease-in-out 3
- }
- 
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey {
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardComparison {
```

#### 71. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L413-L417` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L451-L452) · [Before (L413-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L413-L417)

```diff
-   background-color: #2e80ee;
-   border: 2px solid #0f0f0f;
-   box-shadow: inset 0 1.5px 0 #75abf4, 0 3px 0 #1a1f2e;
-   box-sizing: border-box;
-   color: #fff;
+   background-color: hsla(0, 0%, 64%, .15);
+   color: #a4a4a4;
```

#### 72. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L419` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L454-L455) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L419)

```diff
-   flex-direction: column;
+   font-size: .75rem;
+   gap: .25rem;
```

#### 73. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L421-L422` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L457-L459) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L421-L422)

```diff
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
+   line-height: 1.3;
+   min-height: 1.3em;
+   padding: .4rem 1rem
```

#### 74. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L425-L427` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L462-L463) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L425-L427)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardComparison.StudioMetricCardComparisonAhead {
+   color: #1dd06d
```

#### 75. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L430-L435` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L466-L467) · [Before (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L430-L435)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardComparison.StudioMetricCardComparisonBehind {
+   color: #ff8a80
```

#### 76. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L438-L442` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L470-L471) · [Before (L438-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L438-L442)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey[data-pressing] {
-   background-color: #5497f1;
-   box-shadow: inset 0 1.5px 0 #75abf4, 0 1px 0 #1a1f2e;
-   transform: translateY(2px);
-   transition: none
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank {
+   border-color: var(--studioTopRankColour)
```

#### 77. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L445-L446` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L474-L475) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L445-L446)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey {
-   margin-left: auto
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank .StudioMetricCardValue {
+   color: var(--studioTopRankColour)
```

#### 78. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L449-L451` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L478-L479) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L449-L451)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey>.UiItemIcon {
-   margin-left: calc(var(--own-gap-reach)*-1 - 2px);
-   padding-left: var(--own-gap-reach)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank1 {
+   --studioTopRankColour: #5ce1d8
```

#### 79. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L454-L455` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L482-L483) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L454-L455)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.Hidden {
-   visibility: hidden
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank2 {
+   --studioTopRankColour: #ffb914
```

#### 80. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L458-L461` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L486-L487) · [Before (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L458-L461)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys {
-   --key-gap-reach: 3px;
-   gap: 6px;
-   inset: auto auto calc(100% + 4px + 1.9rem) calc(3rem + 12px)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank3 {
+   --studioTopRankColour: #cfcfcf
```

#### 81. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L464-L465` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L490-L491) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L464-L465)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.NoAuraBar {
-   bottom: calc(100% + 4px)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardPlaceholder .StudioMetricCardIcon {
+   color: #cfcfcf
```

#### 82. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L468-L482` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L494-L495) · [Before (L468-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L468-L482)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys,
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.NoAuraBar {
-     bottom: calc(100% + 160px);
-     left: 0
-   }
- 
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.InventoryOpen {
-     bottom: calc(100% + 4.9rem + 6px)
-   }
- 
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.InventoryOpen.NoAuraBar {
-     bottom: calc(100% + 3rem + 6px)
-   }
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardPlaceholder .StudioMetricCardValue {
+   opacity: .6
```

#### 83. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L485-L486` → after: `L498-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L498-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L498-L505) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L485-L486)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys .TouchInventoryKey.BagKey {
-   margin-left: 0
+ .StudioMetricsTab .StudioMetricsBanner {
+   align-items: center;
+   background-color: rgba(255, 185, 20, .12);
+   border-left: .2rem solid #ffb914;
+   display: flex;
+   font-size: .9rem;
+   gap: .75rem;
+   padding: .75rem 1rem
```

#### 84. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L489-L493` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L508-L510) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L489-L493)

```diff
- .HotBarContainer.Touch .SelectedItemName {
-   bottom: calc(100% + 4.9rem + 4px);
-   margin-bottom: 0;
-   margin-left: var(--hotbar-keys-reach, 0);
-   width: calc(var(--hotbar-slots-width, 42rem) - var(--hotbar-keys-reach, 0px))
+ .StudioMetricsTab .StudioMetricsBannerWarning {
+   background-color: rgba(255, 185, 20, .12);
+   border-left-color: #ffb914
```

#### 85. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L496-L498` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L513-L514) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L496-L498)

```diff
- .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-   bottom: calc(100% + 3rem + 4px);
-   margin-bottom: 0
+ .StudioMetricsTab .StudioMetricsBannerWarning svg {
+   color: #ffb914
```

#### 86. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L501-L505` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L517-L519) · [Before (L501-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L501-L505)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .HotBarContainer.Touch .SelectedItemName {
-     left: 0;
-     width: calc(var(--hotbar-slots-width, 42rem) - min(10px, 2.9vw)*13.25 + .75rem - 4px)
-   }
+ .StudioMetricsTab .StudioMetricsBannerError {
+   background-color: rgba(227, 79, 79, .12);
+   border-left-color: #e34f4f
```

#### 87. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L508-L512` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L522-L523) · [Before (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L508-L512)

```diff
- .HudHide-arrows .HotBarContainer.Touch .HotBarArrow,
- .HudHide-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey,
- .HudHide-inventory .HotBarContainer.Touch .TouchInventoryKeys,
- .HudHide-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   visibility: hidden
+ .StudioMetricsTab .StudioMetricsBannerError svg {
+   color: #e34f4f
```

#### 88. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L515-L516` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L526-L529) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L515-L516)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --shop-key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-shop-scale, 1) + var(--hud-inventory-scale, var(--hud-shop-scale))*0)
+ .StudioMetricsTab .StudioMetricsRangeTabs {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem
```

#### 89. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L519-L521` → after: `L532-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L532-L536) · [Before (L519-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L519-L521)

```diff
- .HotBarContainer.Touch .TouchInventoryKey {
-   --key-tap-growth: calc(max(0px, 36px / var(--key-scale) - 100%)*-1);
-   scale: var(--key-scale)
+ .StudioMetricsTab .StudioMetricsCharts {
+   grid-gap: 1rem;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(auto-fit, minmax(min(24rem, 100%), 1fr))
```

#### 90. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L524-L525` → after: `L539-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L539-L543) · [Before (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L524-L525)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   --key-scale: var(--shop-key-scale)
+ .StudioMetricsTab .StudioMetricsChartsError {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 91. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L528-L529` → after: `L546-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L546-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L546-L548) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L528-L529)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey {
-   --key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-bag-scale, 1) + var(--hud-inventory-scale, var(--hud-bag-scale))*0)
+ .StudioMetricsTab .StudioMetricsChartsError .svg-inline--fa {
+   color: #ffb914;
+   font-size: 1.5rem
```

#### 92. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L532-L534` → after: `L551-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L551-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L551-L556) · [Before (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L532-L534)

```diff
- .HotBarContainer.Touch .TouchInventoryKey>.UiItemIcon:after {
-   content: "";
-   position: absolute
+ .StudioStatsBarChartFilters {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .35rem;
+   justify-content: flex-end
```

#### 93. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L537-L538` → after: `L559-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L559-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L559-L563) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L537-L538)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) 0 0 var(--key-tap-growth)
+ .StudioStatsBarChartFilters .StudioStatsBarChartFiltersHint {
+   color: #cfcfcf;
+   flex-basis: 100%;
+   font-size: .8rem;
+   text-align: left
```

#### 94. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L541-L542` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L566-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L566-L570) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L541-L542)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+ .StudioStatsBarChartFilters .StudioStatsBarChartNameFilter {
+   min-width: 0;
+   padding: .4em .6em;
+   text-align: left;
+   width: 9rem
```

#### 95. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L545-L546` → after: `L573-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L573-L575) · [Before (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L545-L546)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   transform-origin: 100% 100%
+ .StudioStatsBarChartFilters .Dropdown-root,
+ .StudioStatsBarChartFilters .StudioEventPickerDropdown {
+   min-width: 0
```

#### 96. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L549-L551` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L578-L579) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L549-L551)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey,
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey {
-   transform-origin: 0 100%
+ .StudioStatsBarChartFilters .BloxdDropdownControl {
+   padding: .4em 2.5em .4em .6em
```

#### 97. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L554-L555` → after: `L582-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L582-L585) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L554-L555)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey+.BagKey {
-   translate: calc((var(--shop-key-scale) - 1)*clamp(40px, 5.5rem, 52px)) 0
+ .StudioStatsBarChartFilters .BloxdDropdownControl .Dropdown-placeholder {
+   overflow-wrap: anywhere;
+   white-space: normal;
+   width: auto
```

#### 98. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L558-L560` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L588-L593) · [Before (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L558-L560)

```diff
- .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-   --locked-ends-shift: calc((var(--hotbar-slots-width) + 6rem + 24px - var(--locked-ends-width))/2);
-   --locked-ends-width: calc(10*min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - calc(7.8rem + 24px) - (var(--hotbar-ends-width))) / 10)), min(4.75rem, (100vw - calc(15 … [truncated]
+ .StudioStatsBarChartFilters .BloxdDropdownMenu {
+   left: auto;
+   max-width: var(--studio-filter-menu-max-width, none);
+   min-width: 100%;
+   right: 0;
+   width: max-content
```

#### 99. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L563-L566` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L596-L598) · [Before (L563-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L563-L566)

```diff
- @media(orientation:portrait) {
-   .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-     --locked-ends-width: calc(10*min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (var(--hotbar-ends-width))) / 10)), min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1 … [truncated]
-   }
+ .StudioStatsBarChartFilters .BloxdDropdownMenu .Dropdown-option {
+   overflow-wrap: anywhere;
+   white-space: normal
```

#### 100. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L569-L570` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L601-L602) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L569-L570)

```diff
- .HudMove-inventory .HotBarContainer.Touch .TouchInventoryKeys {
-   translate: calc(var(--hud-inventory-dx, 0)*100vw) calc(var(--hud-inventory-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsChart.StudioStatsBarChart .StudioStatsChartCanvas {
+   height: auto
```

#### 101. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L573-L574` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L605-L606) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L573-L574)

```diff
- .HudMove-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   translate: calc(var(--hud-shop-dx, 0)*100vw) calc(var(--hud-shop-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsChart.StudioStatsBarChart .StudioStatsBarChartScroll {
+   overflow: hidden
```

#### 102. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L577-L578` → after: `L609-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L609-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L609-L617) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L577-L578)

```diff
- .HudMove-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey {
-   translate: calc(var(--hud-bag-dx, 0)*100vw) calc(var(--hud-bag-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsChart {
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   min-width: 0;
+   padding: 1rem
```

#### 103. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L581-L582` → after: `L620-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L620-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L620-L625) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L581-L582)

```diff
- .HudMove-bag .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey+.BagKey {
-   translate: calc((var(--shop-key-scale, 1) - 1)*clamp(40px, 5.5rem, 52px) + var(--hud-bag-dx, 0)*100vw) calc(var(--hud-bag-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsChart .StudioStatsChartHeader {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: space-between
```

#### 104. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L585-L587` → after: `L628-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L628-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L628-L633) · [Before (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L585-L587)

```diff
- .HotBarContainer.Touch .HotBarArrow,
- .HotBarContainer.Touch .TouchInventoryKey {
-   opacity: var(--hud-key-opacity, 1)
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
+   font-weight: 800;
+   gap: .4rem
```

#### 105. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L590-L593` → after: `L636-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L636-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L636-L643) · [Before (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L590-L593)

```diff
- .HotBarContainer.Touch .HotBarArrow[data-pressing],
- .HotBarContainer.Touch .TouchInventoryKey[data-pressing] {
-   opacity: 1;
-   transition: none
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartHeaderActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   gap: .35rem;
+   justify-content: flex-end;
+   margin-left: auto
```

#### 106. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L596-L607` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L646-L647) · [Before (L596-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L596-L607)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-shop:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-     translate: calc(var(--touch-keys-above-shift, 0px)*-1 + var(--hud-shop-dx, 0)*100vw) calc(var(--touch-keys-above-moved-drop, 0px) + var(--hud-shop-dy, 0)*var(--hud-viewport-height))
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-bag:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.BagKey {
-     translate: calc(var(--touch-keys-above-shift, 0px)*-1 + var(--hud-bag-dx, 0)*100vw) calc(var(--touch-keys-above-moved-drop, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-bag:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey+.BagKey {
-     translate: calc((var(--shop-key-scale, 1) - 1)*clamp(40px, 5.5rem, 52px) - var(--touch-keys-above-shift, 0px) + var(--hud-bag-dx, 0)*100vw) calc(var(--touch-keys-above-moved-drop, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
-   }
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartHeaderActions .StudioStatsChartSampleSize {
+   color: #cfcfcf
```

#### 107. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L610-L656` → after: `L650-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L650-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L650-L655) · [Before (L610-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L610-L656)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) {
-     --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px);
-     padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
-   }
- 
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: clamp(40px, 5.5rem, 52px)
-   }
- 
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
-   }
- 
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
- ... (31 more removed lines; see GitHub link above)
+ .StudioStatsChart .StudioStatsChartFilters {
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   gap: .35rem;
+   justify-content: flex-end
```

#### 108. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L659-L663` → after: `L658-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L658-L664) · [Before (L659-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L659-L663)

```diff
- @keyframes shopKeyGlow {
-   50% {
-     filter: drop-shadow(0 0 .8rem #ffb914);
-     outline: 3px solid #fff
-   }
+ .StudioStatsChart .StudioStatsChartPlaceholder {
+   align-items: center;
+   display: flex;
+   font-style: italic;
+   height: var(--studio-chart-height, 14rem);
+   justify-content: center;
+   opacity: .7
```

#### 109. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L666-L671` → after: `L667-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L667-L669) · [Before (L666-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L666-L671)

```diff
- @keyframes newItemSparkle {
- 
-   0%,
-   to {
-     transform: scale(1)
-   }
+ .StudioStatsChart .StudioStatsChartCanvas {
+   height: var(--studio-chart-height, 14rem)
+ }
```

#### 110. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L673-L675` → after: `L671-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L671-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L671-L676) · [Before (L673-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L673-L675)

```diff
-   50% {
-     transform: scale(1.3)
-   }
+ .StudioStatsChart .StudioStatsChartLegend {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .75rem;
+   gap: .75rem
```

#### 111. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L678` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L679) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L678)

```diff
- .InvenItem {
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry {
```

#### 112. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L688-L690` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L682-L683) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L688-L690)

```diff
-   height: var(--inven-item-dim, 4rem);
-   justify-content: center;
-   width: var(--inven-item-dim, 4rem)
+   gap: .35rem;
+   min-width: 0
```

#### 113. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L693-L696` → after: `L686-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L686-L689) · [Before (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L693-L696)

```diff
- @media(hover:hover) {
-   .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
-   }
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendSwatch {
+   flex-shrink: 0;
+   height: .2rem;
+   width: .8rem
```

#### 114. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L699-L700` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L692-L694) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L699-L700)

```diff
- .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendSwatch.StudioStatsChartLegendSwatchComparison {
+   background-image: linear-gradient(90deg, currentColor 60%, transparent 0);
+   background-size: .3rem 100%
```

#### 115. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L703-L706` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L697-L700) · [Before (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L703-L706)

```diff
- @media(hover:none) {
-   .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
-   }
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendSwatch.StudioStatsChartLegendSwatchComparisonBand {
+   background-color: currentColor;
+   height: .55rem;
+   opacity: .35
```

#### 116. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L709-L710` → after: `L703-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L703-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L703-L709) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L709-L710)

```diff
- .InvenItem.Highlighted {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 65%, #fff)
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove {
+   align-items: center;
+   color: #a4a4a4;
+   cursor: pointer;
+   display: flex;
+   font-size: .65rem;
+   padding: .1rem
```

#### 117. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L714-L715` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L713-L714) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L714-L715)

```diff
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+   .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove:hover {
+     color: #fff
```

#### 118. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L719-L720` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L718-L719) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L719-L720)

```diff
- .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove.pad-focused {
+   color: #fff
```

#### 119. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L724-L725` → after: `L723-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L723-L724) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L724-L725)

```diff
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+   .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove:active {
+     color: #fff
```

#### 120. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L729-L736` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L728-L731) · [Before (L729-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L729-L736)

```diff
- .InvenItem .InvenItemNewDot {
-   animation: newItemSparkle .9s ease-in-out 2;
-   height: 1.25rem;
-   pointer-events: none;
-   position: absolute;
-   right: .1rem;
-   top: .1rem;
-   width: 1.25rem
+ .StudioStatsChart .StudioStatsChartFooter {
+   align-items: flex-end;
+   display: flex;
+   gap: .75rem
```

#### 121. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L739-L743` → after: `L734-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L734-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L734-L736) · [Before (L739-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L739-L743)

```diff
- .InvenItem .InvenItemNewDot:after,
- .InvenItem .InvenItemNewDot:before {
-   clip-path: polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%);
-   content: "";
-   position: absolute
+ .StudioStatsChart .StudioStatsChartFooter .StudioStatsChartLegend {
+   flex: 1 1;
+   min-width: 0
```

#### 122. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L746-L748` → after: `L739-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L739-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L739-L742) · [Before (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L746-L748)

```diff
- .InvenItem .InvenItemNewDot:before {
-   background-color: #1a1f2e;
-   inset: 0
+ .StudioStatsChart .StudioStatsChartFooter .StudioStatsChartFooterActions {
+   display: flex;
+   gap: .35rem;
+   margin-left: auto
```

#### 123. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L751-L753` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L745-L747) · [Before (L751-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L751-L753)

```diff
- .InvenItem .InvenItemNewDot:after {
-   background-color: #fff;
-   inset: .13rem
+ .StudioStatsChart .StudioStatsChartMarkerLabel {
+   fill: #a4a4a4;
+   font-size: .7rem
```

#### 124. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L756-L759` → after: `L750-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L750-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L750-L755) · [Before (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L756-L759)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .InvenItem .InvenItemNewDot {
-     animation: none
-   }
+ .StudioStatsChart .StudioStatsChartTooltip {
+   background-color: #394980;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   padding: .4rem .6rem
```

#### 125. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L762-L764` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L758-L760) · [Before (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L762-L764)

```diff
- .InvenItem .ItemAmount {
-   font-size: min(max(9px, var(--inven-item-dim, 4rem)*.35), (var(--inven-item-dim, 4rem) - min(5px, max(1px, var(--inven-item-dim, 4rem) - 23px)) - 2px)/(.6*var(--item-amount-chars, 1)));
-   right: min(5px, max(1px, var(--inven-item-dim, 4rem) - 23px))
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipTitle {
+   color: #cfcfcf;
+   font-size: .75rem
```

#### 126. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L767` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L763) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L767)

```diff
- .InvenItem .HotbarItemNumber {
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipValue {
```

#### 127. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L769-L773` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L765) · [Before (L769-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L769-L773)

```diff
-   left: .2rem;
-   line-height: 1.2;
-   pointer-events: none;
-   position: absolute;
-   top: 0
+   font-weight: 800
```

#### 128. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L776-L784` → after: `L768-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L768-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L768-L770) · [Before (L776-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L776-L784)

```diff
- .InvenItem .InvenItemUnfilled {
-   -ms-interpolation-mode: nearest-neighbor;
-   background-size: 100% 100%;
-   height: 85%;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   width: 85%
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipSub {
+   color: #cfcfcf;
+   font-size: .75rem
```

#### 129. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L787` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L773) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L787)

```diff
- .CraftItemFlyAnimation {
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipLine {
```

#### 130. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L790-L796` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L776-L777) · [Before (L790-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L790-L796)

```diff
-   height: 4rem;
-   pointer-events: none;
-   position: fixed;
-   transform: translate(-50%, -50%);
-   transition: left var(--fly-duration) ease-out, top var(--fly-duration) ease-out;
-   width: 4rem;
-   z-index: 17
+   font-size: .75rem;
+   gap: .35rem
```

#### 131. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L799-L800` → after: `L780-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L780-L783) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L799-L800)

```diff
- .CraftItemFlyAnimation.Waiting {
-   visibility: hidden
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipLine .StudioStatsChartTooltipLineSwatch {
+   flex-shrink: 0;
+   height: .5rem;
+   width: .5rem
```

#### 132. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L803-L805` → after: `L786-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L786-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L786-L788) · [Before (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L803-L805)

```diff
- .CraftItemFlyAnimation.Ingredient {
-   transform: translate(-50%, -50%) scale(.8);
-   transition: left var(--fly-duration) ease-in-out, top var(--fly-duration) ease-in-out, transform var(--fly-duration) ease-in, opacity var(--fly-duration) ease-in
+ .StudioSmallIconButton {
+   flex-shrink: 0;
+   font-size: .8rem
```

#### 133. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L808-L810` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L791-L792) · [Before (L808-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L808-L810)

```diff
- .CraftItemFlyAnimation.Ingredient.Arrived {
-   opacity: .6;
-   transform: translate(-50%, -50%) scale(.45)
+ .StudioEventGraph {
+   --studio-chart-height: 24rem
```

#### 134. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L813-L828` → after: `L795-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L795-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L795-L799) · [Before (L813-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L813-L828)

```diff
- .Crosshair {
-   align-items: center;
-   color: #fff;
-   display: flex;
-   font-size: 1.3rem;
-   font-weight: 900;
-   justify-content: center;
-   left: 50%;
-   line-height: 1;
-   margin-top: -2px;
-   pointer-events: none;
-   position: fixed;
-   text-shadow: -1.2px 0 #000, 0 1.2px #000, 1.2px 0 #000, 0 -1.2px #000;
-   top: 50%;
-   translate: -50% -50%;
-   z-index: 1
+ .StudioEventGraph.StudioEventGraphFullscreen .StudioStatsChartCanvas,
+ .StudioEventGraph.StudioEventGraphFullscreen .StudioStatsChartPlaceholder {
+   flex: 1 1;
+   height: auto;
+   min-height: 0
```

#### 135. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L831-L832` → after: `L802-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L802-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L802-L806) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L831-L832)

```diff
- .Crosshair.Touch {
-   font-size: max(1.3rem, 18px)
+ .StudioEventGraph .StudioEventFlowCheckbox {
+   align-items: center;
+   display: flex;
+   gap: .35rem;
+   margin-right: auto
```

#### 136. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L835-L836` → after: `L809-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L809-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L809-L813) · [Before (L835-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L835-L836)

```diff
- .GunCrosshairWrapper {
-   transition: opacity .2s
+ .StudioEventGraph .StudioEventFlowCheckbox label {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .35rem
```

#### 137. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L839-L844` → after: `L816-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L816-L820) · [Before (L839-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L839-L844)

```diff
- .GunCrosshair {
-   background-color: #fff;
-   border: 1px solid #000;
-   position: fixed;
-   transition: transform .2s ease-out;
-   z-index: 1
+ .StudioEventGraph .StudioEventGraphViewport {
+   height: 100%;
+   overflow: hidden;
+   position: relative;
+   width: 100%
```

#### 138. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L847-L858` → after: `L823-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L823-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L823-L829) · [Before (L847-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L847-L858)

```diff
- .GunCrosshairOverlayWrapper {
-   height: 104vh;
-   height: 104dvh;
-   left: 50%;
-   pointer-events: none;
-   position: fixed;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   transition: filter .3s;
-   width: 104vw;
-   width: 104dvw;
-   z-index: 2
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphEmptyMessage {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-style: italic;
+   height: 100%;
+   justify-content: center
```

#### 139. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L861-L862` → after: `L832-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L832-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L832-L834) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L861-L862)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlay {
-   background-color: #000;
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg {
+   cursor: grab;
+   display: block;
```

#### 140. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L864-L868` → after: `L836-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L836-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L836-L838) · [Before (L864-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L864-L868)

```diff
-   left: 0;
-   -webkit-mask-image: radial-gradient(circle, transparent 40%, #000 41%);
-   mask-image: radial-gradient(circle, transparent 40%, #000 41%);
-   position: absolute;
-   top: 0;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none;
```

#### 141. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L872-L874` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L842-L843) · [Before (L872-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L872-L874)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine1,
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine2 {
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgPanning {
+   cursor: grabbing
```

#### 142. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L877-L883` → after: `L846-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L846-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L846-L849) · [Before (L877-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L877-L883)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine1 {
-   border-top: 1px dashed #000;
-   height: 1px;
-   left: 0;
-   top: 50%;
-   translate: 0 -25%;
-   width: 100%
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgCanRemoveEdge .StudioEventGraphEdge,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgCanRemoveEdge .StudioEventGraphEdgeLabel,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgCanRemoveNode .StudioEventGraphNode {
+   cursor: pointer
```

#### 143. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L886-L892` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L852-L854) · [Before (L886-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L886-L892)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine2 {
-   border-left: 1px dashed #000;
-   height: 100%;
-   left: 50%;
-   top: 0;
-   translate: -25% 0;
-   width: 1px
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgCanAddEdge .StudioEventGraphNode,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgDrafting {
+   cursor: crosshair
```

#### 144. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L895-L908` → after: `L857-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L857-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L857-L862) · [Before (L895-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L895-L908)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayDot {
-   border: 1px solid rgba(204, 20, 20, .5);
-   border-radius: 50%;
-   box-sizing: border-box;
-   height: 5px;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   translate: -50% -50%;
-   width: 5px
- }
- 
- .Crosshair.CrosshairInPreview {
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeDraft {
+   fill: none;
+   stroke: #f2f2f2;
+   stroke-width: 2;
+   stroke-dasharray: 6 4;
+   pointer-events: none
```

#### 145. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L911-L915` → after: `L865-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L865-L866) · [Before (L911-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L911-L915)

```diff
- .CrosshairShapes {
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   z-index: 1
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeDraft.StudioEventGraphEdgeDraftInvalid {
+   stroke: #e34f4f
```

#### 146. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L918-L920` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L869-L870) · [Before (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L918-L920)

```diff
- .CrosshairShapes.CrosshairInPreview {
-   position: absolute;
-   z-index: auto
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge {
+   opacity: .55
```

#### 147. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L923-L927` → after: `L873-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L873-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L873-L875) · [Before (L923-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L923-L927)

```diff
- .CrosshairShapes .CrosshairPart,
- .CrosshairShapes .CrosshairRing,
- .CrosshairShapes .CrosshairShapesOrigin,
- .CrosshairShapes .CrosshairShapesPress {
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeLine {
+   fill: none;
+   stroke: #2e80ee
```

#### 148. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L930-L932` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L878-L879) · [Before (L930-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L930-L932)

```diff
- .CrosshairShapes .CrosshairShapesPress {
-   left: 0;
-   top: 0
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeArrow {
+   fill: #2e80ee
```

#### 149. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L935-L936` → after: `L882-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L882-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L882-L885) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L935-L936)

```diff
- .CrosshairShapes.CrosshairSpreads [data-arm] {
-   transition: left .2s ease-out, top .2s ease-out
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeHitArea {
+   fill: none;
+   stroke: transparent;
+   pointer-events: stroke
```

#### 150. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L939-L942` → after: `L888-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L888-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L888-L889) · [Before (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L939-L942)

```diff
- .CrosshairShapes .CrosshairRing {
-   border-radius: 50%;
-   border-style: solid;
-   box-sizing: border-box
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted {
+   opacity: .95
```

#### 151. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L945-L953` → after: `L892-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L892-L893) · [Before (L945-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L945-L953)

```diff
- .Chat {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   min-height: 0;
-   overflow-wrap: break-word;
-   position: relative;
-   word-break: break-word;
-   z-index: 5
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted .StudioEventGraphEdgeLine {
+   stroke: #ad50e3
```

#### 152. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L956-L962` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L896-L897) · [Before (L956-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L956-L962)

```diff
- .Chat .ChatIcons {
-   bottom: -.5rem;
-   display: flex;
-   pointer-events: none;
-   position: absolute;
-   transform: translateY(100%);
-   z-index: 1
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted .StudioEventGraphEdgeArrow {
+   fill: #ad50e3
```

#### 153. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L965-L966` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L900-L901) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L965-L966)

```diff
- .HudMove-chat .Chat .ChatIcons {
-   translate: calc(var(--hud-chat-dx, 0)*100vw) calc(var(--hud-chat-dy, 0)*var(--hud-viewport-height))
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeDimmed {
+   opacity: .15
```

#### 154. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L969-L970` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L904-L905) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L969-L970)

```diff
- .HudHide-chat .Chat .ChatIcons {
-   display: none
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgePending .StudioEventGraphEdgeLine {
+   stroke-dasharray: 4 3
```

#### 155. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L973-L988` → after: `L908-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L908-L911) · [Before (L973-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L973-L988)

```diff
- .Chat .ChatIconWrapper {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   pointer-events: auto;
-   position: relative;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel rect {
+   fill: #22283b;
+   stroke: #2e80ee;
+   stroke-width: 1
```

#### 156. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L991-L996` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L914-L915) · [Before (L991-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L991-L996)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatIconWrapper:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel text {
+   fill: #f2f2f2
```

#### 157. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L999-L1001` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L918-L919) · [Before (L999-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L999-L1001)

```diff
- .Chat .ChatIconWrapper .ChatIcon {
-   font-size: max(min(24px, 2rem), 2rem*var(--hud-chat-scale, 1));
-   padding: .5rem .8rem
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelHighlighted rect {
+   stroke: #ad50e3
```

#### 158. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1004-L1014` → after: `L922-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L922-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L922-L923) · [Before (L1004-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1004-L1014)

```diff
- .Chat .ChatInputWrapper {
-   background-color: rgba(34, 40, 59, .6);
-   border-radius: 0;
-   bottom: -.5rem;
-   box-sizing: border-box;
-   display: flex;
-   gap: .3rem;
-   margin-top: .5rem;
-   position: absolute;
-   transform: translateY(100%) translateZ(0);
-   width: var(--chat-column-width)
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelDimmed {
+   opacity: .35
```

#### 159. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1017-L1039` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L926-L927) · [Before (L1017-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1017-L1039)

```diff
- .Chat .ChatInputWrapper .ChatInputChannel {
-   align-items: center;
-   background: none;
-   border: none;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   display: flex;
-   flex-grow: 0;
-   flex-shrink: 0;
-   font: inherit;
-   font-size: 1.5rem;
-   justify-content: center;
-   letter-spacing: inherit;
- ... (7 more removed lines; see GitHub link above)
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelPending text {
+   opacity: .5
```

#### 160. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1042-L1047` → after: `L930-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L930-L933) · [Before (L1042-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1042-L1047)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatInputWrapper .ChatInputChannel {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode rect {
+   fill: #22283b;
+   stroke: #2e80ee;
+   stroke-width: 1.5
```

#### 161. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1050-L1051` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L936-L937) · [Before (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1050-L1051)

```diff
- .Chat .ChatInputWrapper .ChatInputChannelGlyph {
-   align-self: center
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeName {
+   fill: #f2f2f2
```

#### 162. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1054-L1064` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L940-L942) · [Before (L1054-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1054-L1064)

```diff
- .Chat .ChatInputWrapper .ChatInput {
-   background-color: transparent;
-   border: none;
-   box-sizing: border-box;
-   color: #fff;
-   flex-grow: 1;
-   font-size: 1rem;
-   font-weight: 600;
-   min-width: 0;
-   outline: none;
-   padding: .25rem .5rem
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeDetail,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeValue {
+   fill: #cfcfcf
```

#### 163. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1067-L1068` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L945-L946) · [Before (L1067-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1067-L1068)

```diff
- .Chat .ChatInputWrapper .ChatInput::placeholder {
-   color: #cfcfcf
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodePending .StudioEventGraphNodeValue {
+   opacity: .5
```

#### 164. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1071-L1074` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L949-L950) · [Before (L1071-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1071-L1074)

```diff
- @media(max-width:1200px) {
-   .Chat .ChatInputWrapper .ChatInput {
-     font-size: 2rem
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDraftSource rect {
+   stroke: #f2f2f2
```

#### 165. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1077-L1082` → after: `L953-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L953-L955) · [Before (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1077-L1082)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatInputWrapper .ChatInput {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeOpened rect {
+   stroke: #ffb914;
+   stroke-width: 3
```

#### 166. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1085-L1096` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L958-L960) · [Before (L1085-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1085-L1096)

```diff
- .FloatingActions {
-   align-items: stretch;
-   background-color: #394980;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   display: flex;
-   flex-direction: column;
-   height: auto;
-   overflow: hidden;
-   position: fixed;
-   z-index: 3998
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeHighlighted rect {
+   fill: #453265;
+   stroke: #ad50e3
```

#### 167. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1099-L1106` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L963-L964) · [Before (L1099-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1099-L1106)

```diff
- .FloatingActions .FloatingAction {
-   align-items: center;
-   color: #fff;
-   display: flex;
-   gap: .5rem;
-   padding: .8rem;
-   transition: background-color .1s, color .1s;
-   width: auto
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDropTarget rect {
+   stroke: #1dd06d
```

#### 168. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1109-L1114` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L967-L968) · [Before (L1109-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1109-L1114)

```diff
- @media(hover:hover) {
-   .FloatingActions .FloatingAction:hover {
-     background-color: #3c4b68;
-     color: #ffb914;
-     cursor: pointer
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDropTargetInvalid rect {
+   stroke: #e34f4f
```

#### 169. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1117-L1120` → after: `L971-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L971-L974) · [Before (L1117-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1117-L1120)

```diff
- .FloatingActions .FloatingAction.pad-focused {
-   background-color: #3c4b68;
-   color: #ffb914;
-   cursor: pointer
+ .StudioEventValues {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 170. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1123-L1128` → after: `L977-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L977-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L977-L982) · [Before (L1123-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1123-L1128)

```diff
- @media(hover:none) {
-   .FloatingActions .FloatingAction:active {
-     background-color: #3c4b68;
-     color: #ffb914;
-     cursor: pointer
-   }
+ .StudioEventValues .StudioEventValuesHeader {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: space-between
```

#### 171. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1131-L1132` → after: `L985-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L985-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L985-L988) · [Before (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1131-L1132)

```diff
- .FloatingActions .FloatingAction .svg-inline--fa {
-   color: #ffb914
+ .StudioEventValues .StudioEventValuesHeader .StudioEventValuesMeasure {
+   align-items: center;
+   display: flex;
+   gap: .4rem
```

#### 172. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1135-L1144` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L991-L992) · [Before (L1135-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1135-L1144)

```diff
- @keyframes chatMessageAppear {
-   0% {
-     opacity: 0;
-     transform: translateX(-.25rem)
-   }
- 
-   to {
-     opacity: 1;
-     transform: translateX(0)
-   }
+ .StudioEventValues .StudioEventValuesHeader .StudioStatsBarChartFilters {
+   font-size: .85rem
```

#### 173. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1147-L1149` → after: `L995-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L995-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L995-L1000) · [Before (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1147-L1149)

```diff
- .ChatMessages {
-   align-items: flex-start;
-   box-sizing: border-box;
+ .StudioEventValues .StudioEventValuesMessage {
+   align-items: center;
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   color: #cfcfcf;
```

#### 174. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1151-L1160` → after: `L1002-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1002-L1006) · [Before (L1151-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1151-L1160)

```diff
-   flex-direction: column-reverse;
-   font-size: 1rem;
-   gap: .2rem;
-   overflow-y: auto;
-   scroll-behavior: smooth;
-   scrollbar-gutter: stable
- }
- 
- .ChatMessages.NoScrolling {
-   overflow: hidden
+   font-style: italic;
+   justify-content: center;
+   min-height: 14rem;
+   padding: 1.5rem 1rem;
+   text-align: center
```

#### 175. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1163-L1165` → after: `L1009-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1009-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1009-L1014) · [Before (L1163-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1163-L1165)

```diff
- .ChatMessages.HideScrollbar::-webkit-scrollbar-track {
-   background-color: transparent;
-   box-shadow: inset 0 0 6px transparent
+ .StudioEventValues .StudioEventValuesWorthALook {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   gap: .4rem
```

#### 176. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1168-L1171` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1017-L1018) · [Before (L1168-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1168-L1171)

```diff
- .ChatMessages.HideScrollbar::-webkit-scrollbar {
-   background-color: transparent;
-   max-width: 12px;
-   width: 1.5vmin
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesWorthALookLabel {
+   color: #cfcfcf
```

#### 177. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1174-L1176` → after: `L1021-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1021-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1021-L1029) · [Before (L1174-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1174-L1176)

```diff
- .ChatMessages.HideScrollbar::-webkit-scrollbar-thumb {
-   background-color: transparent;
-   box-shadow: inset 0 0 6px transparent
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag {
+   align-items: center;
+   background-color: rgba(255, 185, 20, .12);
+   border: 1px solid rgba(255, 185, 20, .4);
+   color: #fcd373;
+   cursor: pointer;
+   display: inline-flex;
+   gap: .35rem;
+   padding: .2rem .55rem
```

#### 178. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1180-L1186` → after: `L1033-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1033-L1034) · [Before (L1180-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1180-L1186)

```diff
-   .ChatMessages.HideScrollbar:not(.NoScrolling):hover::-webkit-scrollbar-track {
-     box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
-   }
- 
-   .ChatMessages.HideScrollbar:not(.NoScrolling):hover::-webkit-scrollbar-thumb {
-     background-color: hsla(0, 0%, 95%, .3);
-     box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
+   .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag:hover {
+     background-color: rgba(255, 185, 20, .24)
```

#### 179. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1190-L1191` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1038-L1039) · [Before (L1190-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1190-L1191)

```diff
- .ChatMessages.HideScrollbar:not(.NoScrolling).pad-focused::-webkit-scrollbar-track {
-   box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag.pad-focused {
+   background-color: rgba(255, 185, 20, .24)
```

#### 180. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1194-L1196` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1042-L1045) · [Before (L1194-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1194-L1196)

```diff
- .ChatMessages.HideScrollbar:not(.NoScrolling).pad-focused::-webkit-scrollbar-thumb {
-   background-color: hsla(0, 0%, 95%, .3);
-   box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
+ @media(hover:none) {
+   .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag:active {
+     background-color: rgba(255, 185, 20, .24)
+   }
```

#### 181. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1199-L1206` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1048-L1049) · [Before (L1199-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1199-L1206)

```diff
- .ChatMessages .MessageWrapper {
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: chatMessageAppear;
-   contain: layout;
-   padding: .2rem .4rem;
-   position: relative
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag.StudioEventValuesFlagSelected {
+   border-color: #ffb914
```

#### 182. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1209-L1210` → after: `L1052-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1052-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1052-L1054) · [Before (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1209-L1210)

```diff
- .ChatMessages .MessageWrapper.Still {
-   animation: none
+ .StudioEventValues .StudioEventValuesBasis {
+   color: #a4a4a4;
+   font-size: .8rem
```

#### 183. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1213-L1214` → after: `L1057-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1057-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1057-L1061) · [Before (L1213-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1213-L1214)

```diff
- .ChatMessages .MessageWrapper {
-   border-radius: 0
+ .StudioEventValues .StudioEventValuesWarnings {
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   margin-top: -.4rem
```

#### 184. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1217-L1219` → after: `L1064-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1064-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1064-L1069) · [Before (L1217-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1217-L1219)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper {
-   cursor: pointer;
-   transition: background-color .2s
+ .StudioEventValues .StudioEventValuesWarnings .StudioEventValuesWarning {
+   align-items: baseline;
+   color: #fcd373;
+   display: flex;
+   font-size: .85rem;
+   gap: .5rem
```

#### 185. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1222-L1223` → after: `L1072-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1072-L1073) · [Before (L1222-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1222-L1223)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)) {
-   background-color: rgba(34, 40, 59, .6)
+ .StudioEventValues .StudioEventValuesWarnings .StudioEventValuesWarning .svg-inline--fa {
+   color: #ffb914
```

#### 186. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1226-L1229` → after: `L1076-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1076-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1076-L1080) · [Before (L1226-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1226-L1229)

```diff
- @media(hover:hover) {
-   .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):hover {
-     background-color: rgba(34, 40, 59, .7)
-   }
+ .StudioEventValues .StudioEventValuesCharts {
+   grid-gap: .75rem;
+   display: grid;
+   gap: .75rem;
+   grid-template-columns: repeat(3, 1fr)
```

#### 187. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1232-L1234` → after: `L1083-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1083-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1083-L1086) · [Before (L1232-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1232-L1234)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)).pad-focused {
-   background-color: rgba(34, 40, 59, .7)
- }
+ @media(max-width:1280px) {
+   .StudioEventValues .StudioEventValuesCharts {
+     grid-template-columns: repeat(2, 1fr)
+   }
```

#### 188. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1236-L1238` → after: `L1088-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1088-L1089) · [Before (L1236-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1236-L1238)

```diff
- @media(hover:none) {
-   .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):active {
-     background-color: rgba(34, 40, 59, .7)
+   .StudioEventValues .StudioEventValuesCharts .StudioEventValuesChart:last-child {
+     grid-column: 1/-1
```

#### 189. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1242-L1243` → after: `L1093-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1093-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1093-L1096) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1242-L1243)

```diff
- .ChatMessages .MessageWrapper:not(.ChatMsgSelectWrapper) {
-   background-color: rgba(49, 12, 0, .5)
+ @media(max-width:700px) {
+   .StudioEventValues .StudioEventValuesCharts {
+     grid-template-columns: 1fr
+   }
```

#### 190. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1246-L1252` → after: `L1099-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1099-L1101) · [Before (L1246-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1246-L1252)

```diff
- .ChatMessages .MessageWrapper .ChatMessageBackground {
-   font-size: .7rem;
-   inset: 0;
-   opacity: .6;
-   pointer-events: none;
-   position: absolute;
-   z-index: 0
+ .StudioEventValues .StudioEventValuesChart {
+   --studio-chart-height: 13rem;
+   min-width: 0
```

#### 191. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1255-L1261` → after: `L1104-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1104-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1104-L1108) · [Before (L1255-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1255-L1261)

```diff
- .ChatMessages .MessageWrapper .ChatMessageBackground:after {
-   background-color: rgba(0, 0, 0, .5);
-   border-radius: inherit;
-   content: "";
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesCheckbox {
+   align-items: center;
+   display: flex;
+   gap: .35rem;
+   margin-right: auto
```

#### 192. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1264-L1268` → after: `L1111-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1111-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1111-L1115) · [Before (L1264-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1264-L1268)

```diff
- .ChatMessages .MessageWrapper .TextFromServer {
-   line-height: 0;
-   pointer-events: none;
-   position: relative;
-   z-index: 1
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesCheckbox label {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .35rem
```

#### 193. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1271-L1272` → after: `L1118-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1118-L1122) · [Before (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1271-L1272)

```diff
- .ChatMessages .MessageWrapper .TextFromServer>:not(.TextFromServer) {
-   line-height: normal
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter {
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   margin-top: auto
```

#### 194. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1275-L1276` → after: `L1125-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1125-L1126) · [Before (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1275-L1276)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper {
-   color: #fff
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter .StudioEventValuesSwatchLine {
+   background-color: currentColor
```

#### 195. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1279-L1280` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1129-L1131) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1279-L1280)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper {
-   background-color: #22283b
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter .StudioEventValuesChartNote {
+   color: #a4a4a4;
+   font-style: italic
```

#### 196. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1283-L1284` → after: `L1134-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1134-L1137) · [Before (L1283-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1283-L1284)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)) {
-   background-color: rgba(34, 40, 59, .85)
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesReading {
+   color: #f2f2f2;
+   font-size: .85rem;
+   line-height: 1.35
```

#### 197. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1287-L1290` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1140-L1141) · [Before (L1287-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1287-L1290)

```diff
- @media(hover:hover) {
-   .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):hover {
-     background-color: #22283b
-   }
+ .StudioHeatmap {
+   --studio-chart-height: 34rem
```

#### 198. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1293-L1294` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1144-L1145) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1293-L1294)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)).pad-focused {
-   background-color: #22283b
+ .StudioHeatmap.StudioStatsChart {
+   gap: .5rem
```

#### 199. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1297-L1300` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1148-L1149) · [Before (L1297-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1297-L1300)

```diff
- @media(hover:none) {
-   .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):active {
-     background-color: #22283b
-   }
+ .StudioHeatmap.StudioHeatmapShowingOverview .StudioStatsChartCanvas {
+   height: auto
```

#### 200. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1303-L1304` → after: `L1152-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1152-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1152-L1156) · [Before (L1303-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1303-L1304)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper:not(.ChatMsgSelectWrapper) {
-   background-color: rgba(49, 12, 0, .85)
+ .StudioHeatmap .StudioHeatmapChip {
+   flex-shrink: 0;
+   font-size: .75rem;
+   gap: .4em;
+   white-space: nowrap
```

#### 201. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1307-L1312` → after: `L1159-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1159-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1159-L1162) · [Before (L1307-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1307-L1312)

```diff
- .QuickChat {
-   --quick-chat-flip: clamp(0, (var(--hud-chat-dx, 0) - 0.50005) * 100000, 1);
-   left: calc((1 - var(--quick-chat-flip))*100%);
-   position: absolute;
-   top: 0;
-   translate: calc(var(--quick-chat-flip)*-100%) 0
+ .StudioHeatmap .StudioHeatmapChip .StudioHeatmapChipName {
+   max-width: 14rem;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 202. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1315-L1316` → after: `L1165-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1165-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1165-L1168) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1315-L1316)

```diff
- .HudMove-quickChat .QuickChat {
-   translate: calc(var(--quick-chat-flip)*-100% + var(--hud-quickChat-dx, 0)*100vw) calc(var(--hud-quickChat-dy, 0)*var(--hud-viewport-height))
+ .StudioHeatmap .StudioHeatmapChipCount {
+   font-feature-settings: "tnum";
+   font-variant-numeric: tabular-nums;
+   opacity: .7
```

#### 203. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1319-L1320` → after: `L1171-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1171-L1175) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1319-L1320)

```diff
- .HudHide-quickChat .QuickChat {
-   display: none
+ .StudioHeatmap .StudioHeatmapLayerBar {
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   width: 100%
```

#### 204. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1323-L1339` → after: `L1178-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1178-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1178-L1183) · [Before (L1323-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1323-L1339)

```diff
- .QuickChat .QuickChatIconWrapper {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   display: block;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   pointer-events: auto;
-   position: relative;
-   text-align: inherit;
-   text-shadow: inherit;
- ... (1 more removed lines; see GitHub link above)
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerTitle {
+   align-items: center;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   min-height: 1.5rem
```

#### 205. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1342-L1347` → after: `L1186-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1186-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1186-L1191) · [Before (L1342-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1342-L1347)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .QuickChat .QuickChatIconWrapper:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerTitle .StudioHeatmapClear {
+   border-width: 1px;
+   box-sizing: border-box;
+   font-size: .72rem;
+   min-height: 1.5rem;
+   padding: 0 .55em
```

#### 206. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1350-L1352` → after: `L1194-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1194-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1194-L1198) · [Before (L1350-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1350-L1352)

```diff
- .QuickChat .QuickChatIconWrapper .QuickChatIcon {
-   font-size: max(min(24px, 2rem), 2rem*var(--hud-quickChat-scale, 1));
-   padding: .5rem .8rem
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapTypeChips {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .35rem
```

#### 207. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1355-L1356` → after: `L1201-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1201-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1201-L1204) · [Before (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1355-L1356)

```diff
- .QuickChat .QuickChatIconWrapper.Open {
-   color: #ffb914
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore {
+   align-self: stretch;
+   display: flex;
+   position: relative
```

#### 208. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1359-L1369` → after: `L1207-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1207-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1207-L1212) · [Before (L1359-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1359-L1369)

```diff
- .QuickChat .QuickChatMenu {
-   grid-gap: .25rem;
-   background-color: rgba(38, 52, 93, .85);
-   border-radius: 0;
-   box-sizing: border-box;
-   display: grid;
-   gap: .25rem;
-   grid-template-columns: repeat(4, fit-content(8rem));
-   left: 0;
-   padding: .25rem;
-   pointer-events: auto;
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore:after {
+   border-color: #f2f2f2 transparent transparent;
+   border-style: solid;
+   border-width: 5px 5px 0;
+   content: "";
+   pointer-events: none;
```

#### 209. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1371-L1377` → after: `L1214-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1214-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1214-L1216) · [Before (L1371-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1371-L1377)

```diff
-   top: calc(100% + .25rem);
-   width: max-content
- }
- 
- .QuickChat .QuickChatMenu.Above {
-   bottom: calc(100% + .25rem);
-   top: auto
+   right: .7em;
+   top: 50%;
+   transform: translateY(-50%)
```

#### 210. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1380-L1381` → after: `L1219-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1219-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1219-L1220) · [Before (L1380-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1380-L1381)

```diff
- .QuickChat .QuickChatPhrase {
-   background: none;
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore .StudioHeatmapMoreSelect {
+   appearance: none;
```

#### 211. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1383` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1222) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1383)

```diff
-   border: none;
+   border: 1px solid #0f0f0f;
```

#### 212. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1385-L1387` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1224-L1225) · [Before (L1385-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1385-L1387)

```diff
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #fff;
```

#### 213. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1389-L1400` → after: `L1227-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1227-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1227-L1230) · [Before (L1389-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1389-L1400)

```diff
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   min-height: 44px;
-   min-width: 44px;
-   overflow-wrap: anywhere;
-   padding: .25rem .5rem;
-   text-align: inherit;
-   text-align: center;
-   text-shadow: inherit;
-   text-transform: inherit
+   font-family: inherit;
+   font-size: .75rem;
+   height: 100%;
+   padding: 0 2.2em 0 .6rem
```

#### 214. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1403-L1411` → after: `L1233-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1233-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1233-L1235) · [Before (L1403-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1403-L1411)

```diff
- .QuickChat .QuickChatPhrase .QuickChatPhraseText {
-   -webkit-line-clamp: 3;
-   -webkit-box-orient: vertical;
-   display: -webkit-box;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore .StudioHeatmapMoreSelect:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: 2px
```

#### 215. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1414-L1415` → after: `L1238-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1238-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1238-L1240) · [Before (L1414-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1414-L1415)

```diff
- .QuickChat .QuickChatPhrase.Waiting {
-   color: #cfcfcf
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore .StudioHeatmapMoreSelect option {
+   background-color: #3c4b68;
+   color: #fff
```

#### 216. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1418-L1420` → after: `L1243-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1243-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1243-L1246) · [Before (L1418-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1418-L1420)

```diff
- .RetentionFeaturesWrapper {
-   position: relative;
-   z-index: 6
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine {
+   align-items: center;
+   display: flex;
+   min-height: 1.5rem
```

#### 217. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1423-L1424` → after: `L1249-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1249-L1250) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1423-L1424)

```diff
- .TopScreenCurrencies {
-   color: #fff;
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips {
+   align-items: center;
```

#### 218. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1426-L1431` → after: `L1252-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1252-L1254) · [Before (L1426-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1426-L1431)

```diff
-   flex-direction: row;
-   font-size: 3vmin;
-   height: -moz-fit-content;
-   height: fit-content;
-   width: -moz-fit-content;
-   width: fit-content
+   flex-wrap: wrap;
+   gap: .25rem;
+   min-width: 0
```

#### 219. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1434-L1440` → after: `L1257-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1257-L1260) · [Before (L1434-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1434-L1440)

```diff
- .TopScreenCurrencyDiv {
-   background-color: #394980;
-   border-radius: 0;
-   display: flex;
-   justify-content: center;
-   margin: 3vmin 1.5vmin 1.5vmin;
-   padding: 1.5vmin
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapValueChipsType {
+   color: #cfcfcf;
+   font-size: .72rem;
+   margin-right: .15rem
```

#### 220. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1443-L1444` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1263-L1264) · [Before (L1443-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1443-L1444)

```diff
- .TopScreenCurrencyDiv .svg-inline--fa {
-   vertical-align: sub
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapValueChipsType:after {
+   content: ":"
```

#### 221. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1447-L1448` → after: `L1267-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1267-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1267-L1272) · [Before (L1447-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1447-L1448)

```diff
- .UiCurrencyAmount {
-   margin-left: 1vmin
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip {
+   border-width: 1px;
+   box-sizing: border-box;
+   font-size: .72rem;
+   min-height: 1.5rem;
+   padding: 0 .55em
```

#### 222. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1451-L1460` → after: `L1275-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1275-L1276) · [Before (L1451-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1451-L1460)

```diff
- .VerticalMenuScreenDiv {
-   align-items: center;
-   contain: layout style paint;
-   display: flex;
-   flex-direction: column;
-   height: 75vh;
-   isolation: isolate;
-   justify-content: center;
-   position: fixed;
-   top: max(var(--notchTop), 0px)
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip .StudioHeatmapChipCount {
+   opacity: .85
```

#### 223. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1463-L1471` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1279-L1280) · [Before (L1463-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1463-L1471)

```diff
- .MenuDiv {
-   background-color: rgba(34, 40, 59, .8);
-   border-radius: 0;
-   color: #fff;
-   height: -moz-fit-content;
-   height: fit-content;
-   max-height: 64vh;
-   overflow: hidden;
-   width: 47vw
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip:not(.ActiveSecondaryButton) {
+   border-color: hsla(0, 0%, 81%, .5)
```

#### 224. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1474-L1480` → after: `L1283-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1283-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1283-L1286) · [Before (L1474-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1474-L1480)

```diff
- .MenuHeader {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .5);
-   display: flex;
-   flex-direction: row;
-   font-size: 3vmin;
-   justify-content: center
+ @media(hover:hover) {
+   .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip:not(.ActiveSecondaryButton):hover {
+     border-color: #b6830e
+   }
```

#### 225. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1483-L1488` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1289-L1290) · [Before (L1483-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1483-L1488)

```diff
- .MenuHeaderCategory {
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   margin: 1.5vmin;
-   padding: .8vmin 1.5vmin;
-   text-shadow: 1px 1px 1px #000
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip:not(.ActiveSecondaryButton).pad-focused {
+   border-color: #b6830e
```

#### 226. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1491-L1495` → after: `L1293-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1293-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1293-L1296) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1491-L1495)

```diff
- .MenuCategoryContainer {
-   border-radius: 0;
-   display: flex;
-   flex-direction: column;
-   margin: 1.5vmin
+ @media(hover:none) {
+   .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip:not(.ActiveSecondaryButton):active {
+     border-color: #b6830e
+   }
```

#### 227. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1498-L1499` → after: `L1299-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1299-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1299-L1317) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1498-L1499)

```diff
- .UnselectedHeaderCat {
-   background-color: #394980;
+ .StudioHeatmap .StudioHeatmapPeriod {
+   color: #cfcfcf;
+   white-space: nowrap
+ }
+ 
+ .StudioHeatmap .StudioHeatmapOverview {
+   grid-gap: 12px;
+   display: grid;
+   gap: 12px;
+   grid-template-columns: repeat(4, minmax(0, 1fr));
+   width: 100%
+ }
+ 
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile {
+   container-type: inline-size;
+   align-items: stretch;
+ ... (3 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1501` → after: `L1319-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1319-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1319-L1324) · [Before (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1501)

```diff
-   transition: transform .2s
+   display: flex;
+   flex-direction: column;
+   min-height: 0;
+   min-width: 0;
+   padding: 0;
+   text-align: left
```

#### 229. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1505-L1506` → after: `L1328-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1328-L1329) · [Before (L1505-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1505-L1506)

```diff
-   .UnselectedHeaderCat:hover {
-     transform: scale(1.1)
+   .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile:hover .StudioHeatmapTileLabel {
+     text-decoration: underline
```

#### 230. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1510-L1511` → after: `L1333-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1333-L1334) · [Before (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1510-L1511)

```diff
- .UnselectedHeaderCat.pad-focused {
-   transform: scale(1.1)
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile.pad-focused .StudioHeatmapTileLabel {
+   text-decoration: underline
```

#### 231. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1515-L1516` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1338-L1339) · [Before (L1515-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1515-L1516)

```diff
-   .UnselectedHeaderCat:active {
-     transform: scale(1.1)
+   .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile:active .StudioHeatmapTileLabel {
+     text-decoration: underline
```

#### 232. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1520-L1528` → after: `L1343-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1343-L1344) · [Before (L1520-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1520-L1528)

```diff
- .SelectedHeaderCat {
-   background-color: #394980;
-   color: #ffb914;
-   transform: scale(1.1)
- }
- 
- .BottomScreenMenuWrapper {
-   bottom: var(--notchBottom);
-   box-sizing: border-box;
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile .StudioHeatmapTileName {
+   align-items: center;
```

#### 233. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1530-L1534` → after: `L1346-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1346-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1346-L1352) · [Before (L1530-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1530-L1534)

```diff
-   flex-wrap: wrap-reverse;
-   justify-content: flex-end;
-   padding-right: max(var(--notchRight), 0px);
-   position: fixed;
-   width: 100vw
+   flex-shrink: 0;
+   font-size: .85rem;
+   font-weight: 700;
+   gap: .5rem;
+   height: 22px;
+   justify-content: space-between;
+   white-space: nowrap
```

#### 234. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1537-L1542` → after: `L1355-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1355-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1355-L1358) · [Before (L1537-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1537-L1542)

```diff
- .MenuBannerDiv {
-   height: -moz-fit-content;
-   height: fit-content;
-   margin: auto;
-   min-height: 4rem;
-   z-index: 1
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile .StudioHeatmapTileName .StudioHeatmapTileLabel {
+   max-width: 100%;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 235. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1545-L1549` → after: `L1361-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1361-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1361-L1365) · [Before (L1545-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1545-L1549)

```diff
- .DiscordMenuDivDiv {
-   align-self: flex-end;
-   justify-self: flex-end;
-   margin-top: auto;
-   padding: 1vmin
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile .StudioHeatmapTileMap {
+   aspect-ratio: 1;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   position: relative
```

#### 236. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1552` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1368) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1552)

```diff
- .DiscordMenuDiv {
+ .StudioHeatmap .StudioStatsChartCanvas {
```

#### 237. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1556-L1558` → after: `L1372-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1372-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1372-L1382) · [Before (L1556-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1556-L1558)

```diff
- .DiscordButton {
-   color: #fff;
-   font-size: 3rem
+ .StudioHeatmap .StudioHeatmapMapNote {
+   background-color: rgba(0, 0, 0, .65);
+   font-size: .75rem;
+   left: 50%;
+   max-width: 80%;
+   padding: .3rem .6rem;
+   pointer-events: none;
+   position: absolute;
+   text-align: center;
+   top: 50%;
+   transform: translate(-50%, -50%)
```

#### 238. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1561-L1563` → after: `L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1385) · [Before (L1561-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1561-L1563)

```diff
- .Task {
-   background-color: #394980;
-   border-radius: 0;
+ .StudioHeatmap .StudioHeatmapExpanded {
```

#### 239. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1565-L1568` → after: `L1387-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1387-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1387-L1390) · [Before (L1565-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1565-L1568)

```diff
-   flex-direction: row;
-   justify-content: space-between;
-   margin-bottom: 1.5vmin;
-   padding: .7vmin 1.5vmin
+   flex-direction: column;
+   gap: .4rem;
+   height: 100%;
+   width: 100%
```

#### 240. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1571-L1572` → after: `L1393-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1393-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1393-L1395) · [Before (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1571-L1572)

```diff
- .Task:last-of-type {
-   margin-bottom: 0
+ .StudioHeatmap .StudioHeatmapExpanded.StudioHeatmapExpandedFullscreen {
+   background-color: #3c4b68;
+   padding: 1rem
```

#### 241. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1575-L1576` → after: `L1398-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1398-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1398-L1405) · [Before (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1575-L1576)

```diff
- .Task+.Task {
-   margin-top: 0
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader {
+   grid-gap: .75rem;
+   align-items: center;
+   display: grid;
+   flex-shrink: 0;
+   font-size: .8rem;
+   gap: .75rem;
+   grid-template-columns: 1fr auto 1fr
```

#### 242. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1579-L1581` → after: `L1408-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1408-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1408-L1409) · [Before (L1579-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1579-L1581)

```diff
- .TaskDescDiv {
-   margin-right: .8vmin;
-   width: 60%
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader>:first-child {
+   justify-self: start
```

#### 243. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1584-L1585` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1412) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1584-L1585)

```diff
- .TaskDescDiv,
- .TaskProgress {
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader .StudioHeatmapExpandedName {
```

#### 244. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1587-L1595` → after: `L1414-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1414-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1414-L1417) · [Before (L1587-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1587-L1595)

```diff
-   display: flex
- }
- 
- .TaskProgress {
-   background-color: #1a1f2e;
-   border-radius: 0;
-   justify-content: center;
-   position: relative;
-   width: 40%
+   display: flex;
+   font-size: 1rem;
+   font-weight: 700;
+   gap: .4rem
```

#### 245. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1598-L1606` → after: `L1420-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1420-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1420-L1423) · [Before (L1598-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1598-L1606)

```diff
- .TaskProgressForeground {
-   background-color: #ffb914;
-   border-radius: 0;
-   height: 90%;
-   left: 1%;
-   min-width: 3vmin;
-   position: absolute;
-   top: 5%;
-   transition: width .5s
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader .StudioHeatmapExpandedViews {
+   display: flex;
+   gap: .25rem;
+   justify-self: end
```

#### 246. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1609-L1613` → after: `L1426-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1426-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1426-L1429) · [Before (L1609-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1609-L1613)

```diff
- .TaskProgressText {
-   color: #fff;
-   margin: auto;
-   text-shadow: -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0f, 1px -1px 0 #0f0f0f, 1px 0 0 #0f0f0f, 1px 1px 0 #0f0f0f;
-   z-index: 1
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap {
+   flex: 1 1;
+   min-height: 0;
+   position: relative
```

#### 247. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1616-L1618` → after: `L1432-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1432-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1432-L1439) · [Before (L1616-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1616-L1618)

```diff
- .TaskProgressText .svg-inline--fa,
- .TaskProgressText.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey {
+   background-color: rgba(0, 0, 0, .6);
+   bottom: .5rem;
+   font-size: .75rem;
+   left: .5rem;
+   padding: .3rem .5rem;
+   pointer-events: none;
+   position: absolute
```

#### 248. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1621-L1626` → after: `L1442-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1442-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1442-L1448) · [Before (L1621-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1621-L1626)

```diff
- .TaskProgressText .svg-inline--fa path:only-of-type,
- .TaskProgressText.svg-inline--fa path:only-of-type {
-   stroke: #0f0f0f;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapFadeSlider {
+   display: flex;
+   flex-direction: column;
+   font-size: .7rem;
+   gap: .1rem;
+   margin-top: .3rem;
+   pointer-events: auto
```

#### 249. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1629-L1630` → after: `L1451-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1451-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1451-L1455) · [Before (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1629-L1630)

```diff
- .TaskProgressText {
-   font-size: 2.3vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapFadeSlider input {
+   accent-color: #ffb914;
+   cursor: pointer;
+   margin: 0;
+   width: 10rem
```

#### 250. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1633` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1458) · [Before (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1633)

```diff
- .ClaimRewardButton {
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapPerPositionToggle {
```

#### 251. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1635-L1636` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1460) · [Before (L1635-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1635-L1636)

```diff
-   border-radius: 0;
-   box-sizing: border-box;
+   cursor: pointer;
```

#### 252. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1638-L1640` → after: `L1462-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1462-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1462-L1465) · [Before (L1638-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1638-L1640)

```diff
-   font-size: 1.5vmin;
-   justify-content: center;
-   width: 40%
+   font-size: .7rem;
+   gap: .35rem;
+   margin-top: .7rem;
+   pointer-events: auto
```

#### 253. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1643-L1651` → after: `L1468-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1468-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1468-L1471) · [Before (L1643-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1643-L1651)

```diff
- .RewardBackground {
-   background-color: rgba(26, 31, 46, .6);
-   height: 100vh;
-   height: 100dvh;
-   left: 0;
-   position: fixed;
-   top: 0;
-   width: 100vw;
-   z-index: 2
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapPerPositionToggle input {
+   accent-color: #ffb914;
+   cursor: pointer;
+   margin: 0
```

#### 254. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1654-L1661` → after: `L1474-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1474-L1476) · [Before (L1654-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1654-L1661)

```diff
- .Chest {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: auto;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   width: 20%
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapMapReadout {
+   bottom: auto;
+   top: calc(18px + .5rem)
```

#### 255. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1664-L1669` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1479-L1480) · [Before (L1664-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1664-L1669)

```diff
- .Chest,
- .Rewards {
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%)
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmap3D .StudioHeatmapMapReadout {
+   top: 2.5rem
```

#### 256. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1672` → after: `L1483-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1483-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1483-L1486) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1672)

```diff
- .Rewards {
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline {
+   --time-axis-top: 0.5rem;
+   --time-axis-height: 2rem;
+   align-items: center;
```

#### 257. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1674-L1676` → after: `L1488-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1488-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1488-L1491) · [Before (L1674-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1674-L1676)

```diff
-   flex-direction: row;
-   -webkit-user-select: none;
-   user-select: none
+   flex-shrink: 0;
+   font-size: .8rem;
+   gap: .75rem;
+   min-height: var(--time-axis-height)
```

#### 258. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1679-L1680` → after: `L1494-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1494-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1494-L1498) · [Before (L1679-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1679-L1680)

```diff
- .Reward {
-   align-items: center;
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedPlay {
+   flex-shrink: 0
+ }
+ 
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedTime {
```

#### 259. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1683-L1685` → after: `L1502-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1502-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1502-L1503) · [Before (L1683-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1683-L1685)

```diff
-   font-size: 3vw;
-   justify-content: center;
-   padding: 1vw
+   text-align: right;
+   white-space: nowrap
```

#### 260. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1688-L1693` → after: `L1506-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1506-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1506-L1508) · [Before (L1688-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1688-L1693)

```diff
- .ChestsLeft {
-   font-size: 3vw;
-   left: 50%;
-   position: absolute;
-   top: 75%;
-   transform: translate(-50%, -50%)
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedTime .StudioHeatmapExpandedTimeCount {
+   color: #cfcfcf;
+   font-size: .7rem
```

#### 261. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1696-L1698` → after: `L1511-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1511-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1511-L1514) · [Before (L1696-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1696-L1698)

```diff
- .RewardIcon {
-   animation: rewardJump .35s ease-out 2 alternate both;
-   position: relative
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedTimelineStatus {
+   color: #cfcfcf;
+   flex-shrink: 0;
+   white-space: nowrap
```

#### 262. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1701-L1703` → after: `L1517-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1517-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1517-L1525) · [Before (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1701-L1703)

```diff
- .RewardAmountText {
-   margin-left: 1.5vw;
-   text-shadow: 0 0 2px #000
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis {
+   cursor: ew-resize;
+   flex: 1 1;
+   height: var(--time-axis-height);
+   min-width: 0;
+   padding: 0 .5rem;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none
```

#### 263. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1706-L1713` → after: `L1528-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1528-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1528-L1530) · [Before (L1706-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1706-L1713)

```diff
- @keyframes rewardJump {
-   0% {
-     top: 0
-   }
- 
-   to {
-     top: -300%
-   }
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack {
+   height: 100%;
+   position: relative
```

#### 264. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1716-L1718` → after: `L1533-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1533-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1533-L1536) · [Before (L1716-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1716-L1718)

```diff
- .OpenStar {
-   color: #dbc16e;
-   margin-left: 50vw;
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLine {
+   background-color: #838383;
+   height: 2px;
+   left: 0;
```

#### 265. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1720-L1721` → after: `L1538-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1538-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1538-L1539) · [Before (L1720-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1720-L1721)

```diff
-   transform: translate(-50%, -50%);
-   transition: bottom .7s ease-out, left .7s ease-out, opacity .65s ease-in 50ms
+   right: 0;
+   top: calc(var(--time-axis-top) - 1px)
```

#### 266. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1724-L1728` → after: `L1542-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1542-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1542-L1547) · [Before (L1724-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1724-L1728)

```diff
- .LeaderboardSelectors {
-   display: flex;
-   flex-direction: row;
-   font-size: 3vmin;
-   margin: 1.5vmin 1.5vmin 0
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPicked {
+   background-color: #ffb914;
+   height: 4px;
+   min-width: 2px;
+   position: absolute;
+   top: calc(var(--time-axis-top) - 2px)
```

#### 267. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1731-L1732` → after: `L1550-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1550-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1550-L1556) · [Before (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1731-L1732)

```diff
- .LeaderboardSelect {
-   font-size: 2vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLabel {
+   color: #cfcfcf;
+   font-size: .7rem;
+   position: absolute;
+   top: calc(var(--time-axis-top) + .5rem);
+   transform: translateX(-50%);
+   white-space: nowrap
```

#### 268. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1735-L1736` → after: `L1559-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1559-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1559-L1566) · [Before (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1735-L1736)

```diff
- .LeaderboardSelect+.LeaderboardSelect {
-   margin-left: 1.5vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLabel:before {
+   background-color: #838383;
+   content: "";
+   height: .35rem;
+   left: 50%;
+   position: absolute;
+   top: -.45rem;
+   width: 1px
```

#### 269. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1739-L1744` → after: `L1569-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1569-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1569-L1578) · [Before (L1739-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1739-L1744)

```diff
- .SeeTopText {
-   font-size: 2vmin;
-   height: -moz-fit-content;
-   height: fit-content;
-   margin-left: auto;
-   margin-right: 2vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPoint {
+   background-color: #ffb914;
+   border: 2px solid #22283b;
+   border-radius: 50%;
+   box-sizing: border-box;
+   height: 12px;
+   position: absolute;
+   top: calc(var(--time-axis-top) - 6px);
+   transform: translateX(-50%);
+   width: 12px
```

#### 270. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1747-L1751` → after: `L1581-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1581-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1581-L1583) · [Before (L1747-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1747-L1751)

```diff
- @media(hover:hover) {
-   .SeeTopText:hover {
-     cursor: pointer;
-     text-decoration: underline
-   }
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPoint.StudioHeatmapTimeAxisPointIdle {
+   background-color: #22283b;
+   border-color: #ffb914
```

#### 271. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1754-L1756` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1586-L1587) · [Before (L1754-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1754-L1756)

```diff
- .SeeTopText.pad-focused {
-   cursor: pointer;
-   text-decoration: underline
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPoint:focus-visible {
+   outline: 2px solid #fff
```

#### 272. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1759-L1763` → after: `L1590-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1590-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1590-L1595) · [Before (L1759-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1759-L1763)

```diff
- @media(hover:none) {
-   .SeeTopText:active {
-     cursor: pointer;
-     text-decoration: underline
-   }
+ .StudioHeatmap .StudioHeatmapLegend {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .75rem;
+   gap: .5rem
```

#### 273. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1766-L1770` → after: `L1598-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1598-L1599) · [Before (L1766-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1766-L1770)

```diff
- .LBLoginDiv {
-   font-size: 3vmin;
-   margin: auto;
-   padding: 4vmin;
-   text-align: center
+ .StudioHeatmap .StudioHeatmapLegend .StudioHeatmapLegendInfo {
+   margin-left: auto
```

#### 274. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1773-L1775` → after: `L1602-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1602-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1602-L1606) · [Before (L1773-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1773-L1775)

```diff
- .LBLoginInfo {
-   padding-bottom: 3vmin;
-   z-index: 5
+ .StudioHeatmap .StudioHeatmapLegendKey {
+   display: flex;
+   flex-direction: column;
+   gap: .1rem;
+   min-width: 10rem
```

#### 275. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1778-L1785` → after: `L1609-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1609-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1609-L1612) · [Before (L1778-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1778-L1785)

```diff
- .LBTableWrapper {
-   background-color: #303a59;
-   border-radius: 0;
-   margin: 2vmin 2% 2%;
-   max-height: 41vmin;
-   overflow-y: auto;
-   position: relative;
-   width: 96%
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTitle {
+   font-size: .7rem;
+   font-weight: 700;
+   white-space: nowrap
```

#### 276. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1788-L1794` → after: `L1615-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1615-L1616) · [Before (L1788-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1788-L1794)

```diff
- .LBTable {
-   border-collapse: collapse;
-   font-size: 2.7vmin;
-   position: relative;
-   text-align: left;
-   width: 100%;
-   z-index: 1
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendGradient {
+   height: .5rem
```

#### 277. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1797-L1798` → after: `L1619-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1619-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1619-L1622) · [Before (L1797-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1797-L1798)

```diff
- .LBTableTHead {
-   background-color: #394980
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTicks {
+   font-size: .7rem;
+   height: 1.3em;
+   position: relative
```

#### 278. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1801-L1802` → after: `L1625-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1625-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1625-L1628) · [Before (L1801-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1801-L1802)

```diff
- .LBTableTH {
-   padding: 1vmin 1vmin 1vmin 2vmin
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTicks>span {
+   position: absolute;
+   top: 0;
+   white-space: nowrap
```

#### 279. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1805-L1806` → after: `L1631-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1631-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1631-L1632) · [Before (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1805-L1806)

```diff
- .LBTableTD {
-   padding: .5vmin .5vmin .5vmin 2vmin
+ .StudioHeatmap .StudioHeatmapLegendKey.StudioHeatmapPlayersKey {
+   min-width: 7rem
```

#### 280. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1809-L1810` → after: `L1635-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1635-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1635-L1636) · [Before (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1809-L1810)

```diff
- .LBTableTR+.LBTableTR {
-   border-top: 1px solid #0f0f0f
+ .StudioHeatmap .StudioHeatmapLegendKey.StudioHeatmapPlayersKey .StudioHeatmapLegendGradient {
+   border: 1px solid hsla(0, 0%, 100%, .5)
```

#### 281. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1813-L1814` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1639-L1640) · [Before (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1813-L1814)

```diff
- .LBTableTRYou {
-   background-color: #2671d7
+ .StudioHeatmap .StudioHeatmapExpandedKey .StudioHeatmapPlayersKey {
+   margin-top: .3rem
```

#### 282. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1817-L1818` → after: `L1643-L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1643-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1643-L1648) · [Before (L1817-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1817-L1818)

```diff
- .LBTablePlaceTH {
-   width: 10%
+ .StudioHeatmapMap {
+   --heatmap-axis-band: rgba(0, 0, 0, .35);
+   height: 100%;
+   overflow: hidden;
+   position: relative;
+   width: 100%
```

#### 283. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1821-L1822` → after: `L1651-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1651-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1651-L1657) · [Before (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1821-L1822)

```diff
- .LBTablePlayerTH {
-   width: 50%
+ .StudioHeatmapMap .StudioHeatmapMapCanvas {
+   display: block;
+   left: 0;
+   position: absolute;
+   top: 0;
+   -webkit-user-select: none;
+   user-select: none
```

#### 284. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1825-L1826` → after: `L1660-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1660-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1660-L1662) · [Before (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1825-L1826)

```diff
- .LBTableValueTH {
-   width: 40%
+ .StudioHeatmapMap .StudioHeatmapMapCanvas.StudioHeatmapMapCanvasPannable {
+   cursor: grab;
+   touch-action: none
```

#### 285. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1829-L1834` → after: `L1665-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1665-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1665-L1666) · [Before (L1829-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1829-L1834)

```diff
- .LoaderContainer {
-   align-items: center;
-   display: flex;
-   font-size: 3rem;
-   justify-content: center;
-   padding: 2rem
+ .StudioHeatmapMap .StudioHeatmapMapCanvas.StudioHeatmapMapCanvasDragging {
+   cursor: grabbing
```

#### 286. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1837-L1839` → after: `L1669-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1669-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1669-L1677) · [Before (L1837-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1837-L1839)

```diff
- .LBIncreaseWrapper {
-   height: 20vmin;
-   width: 100%
+ .StudioHeatmapMap .StudioHeatmapMapReadout {
+   background-color: rgba(0, 0, 0, .6);
+   bottom: .5rem;
+   font-size: .75rem;
+   left: .5rem;
+   padding: .25rem .5rem;
+   pointer-events: none;
+   position: absolute;
+   white-space: nowrap
```

#### 287. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1842` → after: `L1680-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1680-L1682) · [Before (L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1842)

```diff
- .LBIncreaseDiv {
+ .StudioHeatmapMap .StudioHeatmapMapControls {
+   align-items: center;
+   bottom: .5rem;
```

#### 288. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1844-L1857` → after: `L1684-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1684-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1684-L1686) · [Before (L1844-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1844-L1857)

```diff
-   margin: auto;
-   padding-top: 7vmin;
-   width: -moz-fit-content;
-   width: fit-content
- }
- 
- .TriangleUp {
-   border-bottom: 3vmin solid #07cc00;
-   border-left: 1.5vmin solid transparent;
-   border-right: 1.5vmin solid transparent;
-   height: 0;
-   margin-right: 1.5vmin;
-   margin-top: 1.3vmin;
-   width: 0
+   gap: .25rem;
+   position: absolute;
+   right: .5rem
```

#### 289. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1860-L1861` → after: `L1689-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1689-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1689-L1692) · [Before (L1860-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1860-L1861)

```diff
- .LBIncreaseText {
-   font-size: 4vmin
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton {
+   background-color: rgba(26, 31, 46, .9);
+   border-color: hsla(0, 0%, 100%, .35);
+   color: #fff
```

#### 290. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1864-L1872` → after: `L1695-L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1695-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1695-L1698) · [Before (L1864-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1864-L1872)

```diff
- .SettingsMenu {
-   color: #fff;
-   display: flex;
-   flex: 1 0 1rem;
-   overflow: hidden;
-   pointer-events: all;
-   position: relative;
-   width: 100%;
-   z-index: 2
+ @media(hover:hover) {
+   .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton:hover {
+     border-color: #b6830e
+   }
```

#### 291. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1875-L1880` → after: `L1701-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1701-L1702) · [Before (L1875-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1875-L1880)

```diff
- .SettingsMenu .SettingsMenuRight {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.25rem;
-   overflow-y: scroll
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton.pad-focused {
+   border-color: #b6830e
```

#### 292. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1883-L1891` → after: `L1705-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1705-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1705-L1708) · [Before (L1883-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1883-L1891)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   gap: .5rem;
-   max-width: 60rem;
-   padding: 2rem;
-   width: 100%
+ @media(hover:none) {
+   .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton:active {
+     border-color: #b6830e
+   }
```

#### 293. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1894-L1899` → after: `L1711-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1711-L1712) · [Before (L1894-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1894-L1899)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   opacity: 1;
-   padding: 1rem
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton.ActiveSecondaryButton {
+   border-color: #ffb914
```

#### 294. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1902-L1903` → after: `L1715-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1715-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1715-L1719) · [Before (L1902-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1902-L1903)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxWarning {
-   border: 1px solid #ffb914
+ .StudioHeatmapMap .StudioHeatmapMapControls .StudioHeatmapSchematicStatus {
+   background-color: rgba(0, 0, 0, .6);
+   font-size: .75rem;
+   padding: .25rem .5rem;
+   white-space: nowrap
```

#### 295. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1906-L1907` → after: `L1722-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1722-L1724) · [Before (L1906-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1906-L1907)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxFeatured {
-   border-color: #ffb914
+ .StudioAiAskOverride {
+   flex: 0 1 22rem;
+   min-width: 0
```

#### 296. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1910-L1912` → after: `L1727-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1727-L1728) · [Before (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1910-L1912)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxDisabled {
-   opacity: .5;
-   pointer-events: none
+ .StudioAiAskOverride .Dropdown-root {
+   width: 100%
```

#### 297. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1915-L1918` → after: `L1731-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1731-L1732) · [Before (L1915-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1915-L1918)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup {
-   display: flex;
-   flex-direction: column;
-   gap: 0
+ .StudioAiAskOverride .Dropdown-control {
+   padding-right: 2.5em
```

#### 298. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1921-L1924` → after: `L1735-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1735-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1735-L1738) · [Before (L1921-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1921-L1924)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:first-of-type {
-   border-bottom: none;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
+ .StudioAiAskOverride .Dropdown-placeholder {
+   overflow: hidden;
+   text-overflow: ellipsis;
+   width: auto
```

#### 299. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1927-L1930` → after: `L1741-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1741-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1741-L1745) · [Before (L1927-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1927-L1930)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:first-of-type):not(:last-of-type) {
-   border-bottom: none;
-   border-radius: 0;
-   border-top: none
+ .StudioAiAnswerText {
+   font-size: 1.1rem;
+   line-height: 1.5;
+   user-select: text;
+   -webkit-user-select: text
```

#### 300. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1933-L1936` → after: `L1748-L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1748-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1748-L1750) · [Before (L1933-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1933-L1936)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:last-of-type {
-   border-top: none;
-   border-top-left-radius: 0;
-   border-top-right-radius: 0
+ .StudioAiAnswerText h3,
+ .StudioAiAnswerText h4 {
+   margin: 1rem 0 .25rem
```

#### 301. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1939-L1940` → after: `L1753-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1753-L1754) · [Before (L1939-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1939-L1940)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .VerticalChunkLoadSlider .rangeslider {
-   width: 35%
+ .StudioAiAnswerText h3 {
+   font-size: 1.4rem
```

#### 302. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1943-L1949` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1757-L1758) · [Before (L1943-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1943-L1949)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsBoxWarning {
-   background-color: #ffb914;
-   border: 1px solid #ffb914;
-   color: #000;
-   font-size: 1rem;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .StudioAiAnswerText h4 {
+   font-size: 1.2rem
```

#### 303. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1952-L1958` → after: `L1761-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1761-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1761-L1764) · [Before (L1952-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1952-L1958)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightFooter {
-   border-top: 2px solid hsla(0, 0%, 95%, .1);
-   box-sizing: border-box;
-   display: flex;
-   justify-content: flex-end;
-   padding: .5rem 1rem;
-   width: 100%
+ .StudioAiAnswerText ol,
+ .StudioAiAnswerText p,
+ .StudioAiAnswerText ul {
+   margin: .4rem 0
```

#### 304. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1961-L1962` → after: `L1767-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1767-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1767-L1769) · [Before (L1961-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1961-L1962)

```diff
- .SettingBoxWithButton {
-   gap: .5rem 1rem
+ .StudioAiAnswerText ol,
+ .StudioAiAnswerText ul {
+   padding-left: 1.5rem
```

#### 305. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1965-L1970` → after: `L1772-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1772-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1772-L1775) · [Before (L1965-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1965-L1970)

```diff
- .SegmentedSettingRow,
- .SettingBoxWithButton {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   justify-content: space-between
+ .StudioAiAnswerText code {
+   background-color: #303a59;
+   overflow-wrap: anywhere;
+   padding: 0 .2rem
```

#### 306. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1973-L1974` → after: `L1778-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1778-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1778-L1779) · [Before (L1973-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1973-L1974)

```diff
- .SegmentedSettingRow {
-   gap: .75rem
+ .StudioAiAnswerText table {
+   border-collapse: collapse
```

#### 307. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1977-L1979` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1782-L1785) · [Before (L1977-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1977-L1979)

```diff
- .CheckboxContainer {
-   color: #fff;
-   cursor: pointer
+ .StudioAiAnswerText table td,
+ .StudioAiAnswerText table th {
+   border: 1px solid #303a59;
+   padding: .2rem .5rem
```

#### 308. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1982-L1983` → after: `L1788-L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1788-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1788-L1790) · [Before (L1982-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1982-L1983)

```diff
- .CheckboxContainer .CheckboxInputAndText {
-   display: flex
+ .StudioAiAnswerSummary p {
+   font-weight: 700;
+   margin-top: 0
```

#### 309. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1986-L1989` → after: `L1793-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1793-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1793-L1797) · [Before (L1986-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1986-L1989)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxText {
-   font-size: 1.25rem;
-   margin-left: 1rem;
-   text-align: left
+ .StudioAiAnswerText p.StudioAiKidGoingWell {
+   align-items: baseline;
+   display: flex;
+   gap: .5rem;
+   margin: .4rem 0 .6rem
```

#### 310. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1992-L1996` → after: `L1800-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1800-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1800-L1802) · [Before (L1992-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1992-L1996)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxDescription {
-   color: #cfcfcf;
-   font-size: .9rem;
-   margin-left: 1rem;
-   text-align: left
+ .StudioAiAnswerText p.StudioAiKidGoingWell svg {
+   color: #1dd06d;
+   flex-shrink: 0
```

#### 311. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L1999-L2001` → after: `L1805-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1805-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1805-L1808) · [Before (L1999-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L1999-L2001)

```diff
- .SettingsTextDiv {
-   font-size: 1.25rem;
-   margin-top: .7rem
+ .StudioAiAnswerSection h3 {
+   align-items: center;
+   display: flex;
+   gap: .5rem
```

#### 312. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2004-L2005` → after: `L1811-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1811-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1811-L1812) · [Before (L2004-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2004-L2005)

```diff
- .SettingsTextInputCircleInfo {
-   margin-left: .7rem
+ .StudioAiAnswerSection-goingWell h3 svg {
+   color: #1dd06d
```

#### 313. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2008-L2013` → after: `L1815-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1815-L1816) · [Before (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2008-L2013)

```diff
- .SettingsTextInput {
-   font-size: 1.1rem;
-   margin-top: 1rem;
-   padding: .8rem;
-   text-align: start;
-   width: 25rem
+ .StudioAiAnswerSection-fixFirst h3 svg {
+   color: #fcd373
```

#### 314. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2016-L2017` → after: `L1819-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1819-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1819-L1820) · [Before (L2016-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2016-L2017)

```diff
- .SliderText {
-   color: #fff
+ .StudioAiAnswerSection-tryNext h3 svg {
+   color: #85baff
```

#### 315. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2020-L2021` → after: `L1823-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1823-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1823-L1827) · [Before (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2020-L2021)

```diff
- .SettingsSlider {
-   margin: auto
+ .StudioAiNextChange {
+   background-color: rgba(57, 73, 128, .4);
+   border: 2px solid rgba(255, 185, 20, .35);
+   margin: .5rem 0 .75rem;
+   padding: .6rem .9rem
```

#### 316. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2024` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1830) · [Before (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2024)

```diff
- .SliderHeader {
+ .StudioAiNextChange h4 {
```

#### 317. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2027-L2029` → after: `L1833-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1833-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1833-L1835) · [Before (L2027-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2027-L2029)

```diff
-   gap: .75rem;
-   justify-content: space-between;
-   min-height: 2rem
+   font-size: 1.15rem;
+   gap: .5rem;
+   margin: 0 0 .35rem
```

#### 318. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2032-L2035` → after: `L1838-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1838-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1838-L1839) · [Before (L2032-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2032-L2035)

```diff
- @media(pointer:coarse) {
-   .SliderHeader {
-     min-height: 44px
-   }
+ .StudioAiNextChange h4 svg {
+   color: #ffb914
```

#### 319. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2038-L2039` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1842-L1843) · [Before (L2038-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2038-L2039)

```diff
- .SliderHeader .SliderText {
-   min-width: 0
+ .StudioAiNextChange>:last-child {
+   margin-bottom: 0
```

#### 320. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2042-L2044` → after: `L1846-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1846-L1847) · [Before (L2042-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2042-L2044)

```diff
- .SliderHeader .SecondaryButton {
-   flex-shrink: 0;
-   font-size: 1rem
+ .StudioAiNextChange strong {
+   color: #fff
```

#### 321. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2047-L2052` → after: `L1850-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1850-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1850-L1856) · [Before (L2047-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2047-L2052)

```diff
- @media(pointer:coarse) {
-   .SliderHeader .SecondaryButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioAiNextChangeProgress {
+   border: 1px solid hsla(0, 0%, 95%, .1);
+   color: #cfcfcf;
+   font-size: .9rem;
+   font-weight: 700;
+   margin-left: auto;
+   padding: 0 .6rem
```

#### 322. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2055-L2056` → after: `L1859-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1859-L1861) · [Before (L2055-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2055-L2056)

```diff
- .SliderDiv {
-   margin: auto
+ .StudioAiNextChangeProgress.StudioAiNextChangeProgressDone {
+   border-color: #1dd06d;
+   color: #1dd06d
```

#### 323. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2059-L2060` → after: `L1864-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1864-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1864-L1866) · [Before (L2059-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2059-L2060)

```diff
- .SliderCapped .rangeslider {
-   background-image: linear-gradient(to right, transparent calc(16px + (100% - 32px)*var(--slider-selectable)), hsla(0, 0%, 51%, .5) calc(16px + (100% - 32px)*var(--slider-selectable)))
+ .StudioAiAnswerText ol.StudioAiNextChangeSteps {
+   list-style: none;
+   padding-left: 0
```

#### 324. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2063-L2065` → after: `L1869-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1869-L1870) · [Before (L2063-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2063-L2065)

```diff
- .SettingNote {
-   color: #cfcfcf;
-   font-size: 1rem
+ .StudioAiNextChangeStep {
+   margin: .3rem 0
```

#### 325. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2068-L2069` → after: `L1873-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1873-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1873-L1877) · [Before (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2068-L2069)

```diff
- .CheckboxContainer .SettingNote {
-   margin-top: .4rem
+ .StudioAiNextChangeStep>label {
+   align-items: flex-start;
+   cursor: pointer;
+   display: flex;
+   gap: .6rem
```

#### 326. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2072-L2077` → after: `L1880-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1880-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1880-L1886) · [Before (L2072-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2072-L2077)

```diff
- .rangeslider {
-   background: #1a1f2e;
-   border-radius: 0;
-   margin: 20px 0;
-   position: relative;
-   touch-action: none
+ .StudioAiNextChangeStep input {
+   accent-color: #1dd06d;
+   cursor: pointer;
+   flex-shrink: 0;
+   height: 1.15rem;
+   margin: .2rem 0 0;
+   width: 1.15rem
```

#### 327. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2080-L2084` → after: `L1889-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1889-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1889-L1891) · [Before (L2080-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2080-L2084)

```diff
- .rangeslider,
- .rangeslider .rangeslider__fill {
-   border-radius: 0;
-   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4);
-   display: block
+ .StudioAiNextChangeStep.StudioAiNextChangeStepDone>label>span {
+   color: #a4a4a4;
+   text-decoration: line-through
```

#### 328. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2087-L2094` → after: `L1894-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1894-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1894-L1900) · [Before (L2087-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2087-L2094)

```diff
- .rangeslider .rangeslider__handle {
-   background: #f2f2f2;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: 0 1px 3px rgba(0, 0, 0, .4), 0 -1px 3px rgba(0, 0, 0, .4);
-   cursor: pointer;
-   display: inline-block;
-   position: absolute
+ .StudioAiAnswerText p.StudioAiNextChangeTarget {
+   align-items: baseline;
+   border-top: 1px solid hsla(0, 0%, 95%, .1);
+   display: flex;
+   gap: .6rem;
+   margin-top: .5rem;
+   padding-top: .45rem
```

#### 329. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2097-L2102` → after: `L1903-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1903-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1903-L1905) · [Before (L2097-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2097-L2102)

```diff
- @media(pointer:coarse) {
-   .rangeslider .rangeslider__handle:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioAiAnswerText p.StudioAiNextChangeTarget svg {
+   color: #1dd06d;
+   flex-shrink: 0
```

#### 330. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2105-L2106` → after: `L1908-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1908-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1908-L1912) · [Before (L2105-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2105-L2106)

```diff
- .rangeslider .rangeslider__handle .rangeslider__active {
-   opacity: 1
+ .StudioAiAnswerText p.StudioAiNextChangeThen {
+   align-items: baseline;
+   display: flex;
+   gap: .6rem;
+   margin-top: .5rem
```

#### 331. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2109-L2120` → after: `L1915-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1915-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1915-L1917) · [Before (L2109-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2109-L2120)

```diff
- .rangeslider .rangeslider__handle-tooltip {
-   background-color: #394980;
-   color: #fff;
-   display: inline-block;
-   font-size: 14px;
-   font-weight: 400;
-   height: 40px;
-   left: 50%;
-   position: absolute;
-   text-align: center;
-   transform: translate3d(-50%, 0, 0);
-   width: 40px
+ .StudioAiAnswerText p.StudioAiNextChangeThen svg {
+   color: #85baff;
+   flex-shrink: 0
```

#### 332. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2123-L2126` → after: `L1920-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1920-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1920-L1922) · [Before (L2123-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2123-L2126)

```diff
- .rangeslider .rangeslider__handle-tooltip span {
-   display: inline-block;
-   line-height: 100%;
-   margin-top: 12px
+ .StudioAiNextChange .StudioAiNextChangeCode {
+   background-color: #303a59;
+   margin: .5rem 0
```

#### 333. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2129-L2133` → after: `L1925-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1925-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1925-L1929) · [Before (L2129-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2129-L2133)

```diff
- .rangeslider .rangeslider__handle-tooltip:after {
-   content: " ";
-   height: 0;
-   position: absolute;
-   width: 0
+ .StudioAiNextChange .StudioAiNextChangeCode .StudioAiTrackLineHeader>span {
+   align-items: center;
+   color: #cfcfcf;
+   display: inline-flex;
+   gap: .4rem
```

#### 334. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2136-L2137` → after: `L1932-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1932-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1932-L1933) · [Before (L2136-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2136-L2137)

```diff
- .rangeslider-horizontal {
-   height: 12px
+ .StudioAiNextChange .StudioAiNextChangeCode pre {
+   font-size: 1.05em
```

#### 335. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2140-L2143` → after: `L1936-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1936-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1936-L1940) · [Before (L2140-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2140-L2143)

```diff
- .rangeslider-horizontal .rangeslider__fill {
-   background-color: #2e80ee;
-   height: 100%;
-   top: 0
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck,
+ .StudioAiAnswerText p.StudioAiNextChangeWhere {
+   font-size: .95em;
+   margin: .4rem 0 0;
+   overflow-wrap: anywhere
```

#### 336. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2146-L2150` → after: `L1943-L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1943-L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1943-L1944) · [Before (L2146-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2146-L2150)

```diff
- .rangeslider-horizontal .rangeslider__handle {
-   height: 30px;
-   top: 50%;
-   transform: translate3d(-50%, -50%, 0);
-   width: 30px
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck {
+   color: #fcd373
```

#### 337. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2153-L2162` → after: `L1947-L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1947-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1947-L1948) · [Before (L2153-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2153-L2162)

```diff
- .rangeslider-horizontal .rangeslider__handle:after {
-   background-color: #cfcfcf;
-   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4), inset 0 -1px 3px rgba(0, 0, 0, .4);
-   content: " ";
-   height: 16px;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 16px
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck.StudioAiNextChangeCodeAdd {
+   color: inherit
```

#### 338. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2165-L2166` → after: `L1951-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1951-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1951-L1953) · [Before (L2165-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2165-L2166)

```diff
- .rangeslider-horizontal .rangeslider__handle-tooltip {
-   top: -55px
+ .StudioAiNextChangeCode p.StudioAiNextChangeWhere {
+   border-top: 1px dashed hsla(0, 0%, 95%, .1);
+   padding-top: .35rem
```

#### 339. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2169-L2175` → after: `L1956-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1956-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1956-L1958) · [Before (L2169-L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2169-L2175)

```diff
- .rangeslider-horizontal .rangeslider__handle-tooltip:after {
-   border-left: 8px solid transparent;
-   border-right: 8px solid transparent;
-   border-top: 8px solid #394980;
-   bottom: -8px;
-   left: 50%;
-   transform: translate3d(-50%, 0, 0)
+ .StudioAiNextChangeTitle {
+   color: #fff;
+   font-weight: 700
```

#### 340. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2178-L2182` → after: `L1961-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1961-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1961-L1964) · [Before (L2178-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2178-L2182)

```diff
- .rangeslider-vertical {
-   background-color: transparent;
-   height: 150px;
-   margin: 20px auto;
-   max-width: 10px
+ .StudioAiNextChangeBasis {
+   color: #cfcfcf;
+   font-size: .9rem;
+   white-space: normal
```

#### 341. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2185-L2187` → after: `L1967-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1967-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1967-L1970) · [Before (L2185-L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2185-L2187)

```diff
- .rangeslider-vertical .rangeslider__fill,
- .rangeslider-vertical .rangeslider__handle {
-   position: absolute
+ .StudioAiCheckPlan {
+   border: 1px dashed hsla(0, 0%, 95%, .1);
+   margin-top: .5rem;
+   padding: .45rem .75rem
```

#### 342. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2190-L2194` → after: `L1973-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1973-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1973-L1975) · [Before (L2190-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2190-L2194)

```diff
- .rangeslider-vertical .rangeslider__fill {
-   background-color: #2e80ee;
-   bottom: 0;
-   box-shadow: none;
-   width: 100%
+ .StudioAiCheckPlan p {
+   margin: .2rem 0 0;
+   overflow-wrap: anywhere
```

#### 343. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2197-L2201` → after: `L1978-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1978-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1978-L1983) · [Before (L2197-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2197-L2201)

```diff
- .rangeslider-vertical .rangeslider__handle {
-   box-shadow: none;
-   height: 10px;
-   left: -10px;
-   width: 30px
+ .StudioAiCheckPlan p.StudioAiCheckPlanTitle {
+   align-items: center;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   margin: 0
```

#### 344. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2204-L2207` → after: `L1986-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1986-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1986-L1987) · [Before (L2204-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2204-L2207)

```diff
- .rangeslider-vertical .rangeslider__handle-tooltip {
-   left: -100%;
-   top: 50%;
-   transform: translate3d(-50%, -50%, 0)
+ .StudioAiCheckPlan p.StudioAiCheckPlanTitle svg {
+   color: #1dd06d
```

#### 345. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2210-L2215` → after: `L1990-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1990-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1990-L1992) · [Before (L2210-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2210-L2215)

```diff
- .rangeslider-vertical .rangeslider__handle-tooltip:after {
-   border-bottom: 8px solid transparent;
-   border-left: 8px solid #394980;
-   border-top: 8px solid transparent;
-   left: 100%;
-   top: 12px
+ .StudioAiCheckPlan p.StudioAiCheckPlanOneLine {
+   align-items: baseline;
+   font-weight: inherit
```

#### 346. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2218-L2219` → after: `L1995-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1995-L1996) · [Before (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2218-L2219)

```diff
- .rangeslider-reverse.rangeslider-horizontal .rangeslider__fill {
-   right: 0
+ .StudioAiCheckPlan p.StudioAiCheckPlanOneLine svg {
+   flex-shrink: 0
```

#### 347. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2222-L2224` → after: `L1999-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L1999-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L1999-L2001) · [Before (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2222-L2224)

```diff
- .rangeslider-reverse.rangeslider-vertical .rangeslider__fill {
-   bottom: inherit;
-   top: 0
+ .StudioAiCheckPlan p.StudioAiCheckPlanUndo {
+   color: #cfcfcf;
+   font-size: .95em
```

#### 348. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2227-L2228` → after: `L2004-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2004-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2004-L2008) · [Before (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2227-L2228)

```diff
- .rangeslider__labels {
-   position: relative
+ .StudioAiAnswerText .StudioAiDataFacts {
+   background-color: rgba(57, 73, 128, .4);
+   border-left: .3rem solid #85baff;
+   margin: .6rem 0;
+   padding: .45rem .75rem
```

#### 349. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2231-L2239` → after: `L2011-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2011-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2011-L2016) · [Before (L2231-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2231-L2239)

```diff
- .rangeslider-vertical .rangeslider__labels {
-   height: 100%;
-   left: 10px;
-   list-style-type: none;
-   margin: 0 0 0 24px;
-   padding: 0;
-   position: relative;
-   text-align: left;
-   width: 250px
+ .StudioAiAnswerText .StudioAiDataFacts p.StudioAiDataFactsTitle {
+   align-items: center;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   margin: 0
```

#### 350. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2242-L2244` → after: `L2019-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2019-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2019-L2020) · [Before (L2242-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2242-L2244)

```diff
- .rangeslider-vertical .rangeslider__labels .rangeslider__label-item {
-   position: absolute;
-   transform: translate3d(0, -50%, 0)
+ .StudioAiAnswerText .StudioAiDataFacts p.StudioAiDataFactsTitle svg {
+   color: #85baff
```

#### 351. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2247-L2256` → after: `L2023-L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2023-L2024) · [Before (L2247-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2247-L2256)

```diff
- .rangeslider-vertical .rangeslider__labels .rangeslider__label-item:before {
-   background: #000;
-   content: "";
-   height: 2px;
-   left: -14px;
-   position: absolute;
-   top: 50%;
-   transform: translateY(-50%);
-   width: 10px;
-   z-index: -1
+ .StudioAiAnswerText .StudioAiDataFacts ul {
+   margin: .2rem 0 0
```

#### 352. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2259-L2265` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2027-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2027-L2028) · [Before (L2259-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2259-L2265)

```diff
- .rangeslider__labels .rangeslider__label-item {
-   cursor: pointer;
-   display: inline-block;
-   font-size: 14px;
-   position: absolute;
-   top: 10px;
-   transform: translate3d(-50%, 0, 0)
+ .StudioAiAnswerText .StudioAiDataFacts li {
+   overflow-wrap: anywhere
```

#### 353. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2268-L2271` → after: `L2031-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2031-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2031-L2033) · [Before (L2268-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2268-L2271)

```diff
- .AlternativeDomainsTitle {
-   color: #f2f2f2;
-   font-size: 1.4rem;
-   margin-bottom: 1rem
+ .StudioAiAnswerText .StudioAiDataFacts li.StudioAiHardestSteps ol {
+   margin: .1rem 0 0;
+   padding-left: 1.4rem
```

#### 354. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2274-L2277` → after: `L2036-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2036-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2036-L2039) · [Before (L2274-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2274-L2277)

```diff
- .AlternativeDomainsList {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .75rem
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiAlsoInData {
+   background-color: transparent;
+   border-left-color: hsla(0, 0%, 95%, .1);
+   margin-top: -.3rem
```

#### 355. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2280-L2294` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2042-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2042-L2043) · [Before (L2280-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2280-L2294)

```diff
- @media(forced-colors:active) {
-   .rangeslider {
-     border: 1px solid CanvasText
-   }
- 
-   .rangeslider .rangeslider__fill {
-     background-color: Highlight;
-     forced-color-adjust: none
-   }
- 
-   .rangeslider .rangeslider__handle {
-     background: ButtonText;
-     border-color: Canvas;
-     forced-color-adjust: none
-   }
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiAlsoInData p.StudioAiDataFactsTitle svg {
+   color: #cfcfcf
```

#### 356. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2297-L2298` → after: `L2046-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2046-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2046-L2048) · [Before (L2297-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2297-L2298)

```diff
- .GameBackgroundScreen.InviteLinkBoxBackgroundScreen {
-   z-index: 7
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents {
+   background-color: transparent;
+   border-left-color: hsla(0, 0%, 95%, .1)
```

#### 357. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2301` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2051) · [Before (L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2301)

```diff
- .InviteLinkBox {
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle {
```

#### 358. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2303-L2306` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2053) · [Before (L2303-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2303-L2306)

```diff
-   background-color: #22283b;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   cursor: pointer;
```

#### 359. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2308-L2316` → after: `L2055-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2055-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2055-L2057) · [Before (L2308-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2308-L2316)

```diff
-   flex-direction: column;
-   font-size: 1.25rem;
-   max-width: 75vw;
-   padding: 2rem
- }
- 
- .InviteLinkBoxHeader {
-   font-size: 2rem;
-   margin-bottom: 2.5rem
+   font-weight: 700;
+   gap: .5rem;
+   list-style: none
```

#### 360. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2319-L2322` → after: `L2060-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2060-L2061) · [Before (L2319-L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2319-L2322)

```diff
- .InviteLinkBoxDescription {
-   font-size: 1.25rem;
-   line-height: 1.5em;
-   text-align: center
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle::-webkit-details-marker {
+   display: none
```

#### 361. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2325-L2327` → after: `L2064-L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2064-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2064-L2065) · [Before (L2325-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2325-L2327)

```diff
- .InviteLinkBoxSubheader {
-   font-size: 1.75rem;
-   margin-bottom: .75rem
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle svg {
+   color: #cfcfcf
```

#### 362. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2330-L2334` → after: `L2068-L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2068-L2069) · [Before (L2330-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2330-L2334)

```diff
- .CopyTextRow {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   max-width: 100%
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle svg.StudioAiYourEventsCaret {
+   transition: transform .15s
```

#### 363. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2337-L2349` → after: `L2072-L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2072-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2072-L2074) · [Before (L2337-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2337-L2349)

```diff
- .CopyTextRow .CopyTextRowText {
-   background-color: #394980;
-   border-color: #1a2139 #6578ba #6578ba #1a2139;
-   border-radius: 0;
-   border-style: solid;
-   border-width: .2rem;
-   font-size: 1rem;
-   margin-right: 1.5rem;
-   overflow-x: auto;
-   padding: .5rem;
-   -webkit-user-select: all;
-   user-select: all;
-   white-space: nowrap
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents p.StudioAiYourEventsHint {
+   color: #cfcfcf;
+   margin: .2rem 0 0
```

#### 364. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2352-L2353` → after: `L2077-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2077-L2078) · [Before (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2352-L2353)

```diff
- .CopyTextRow .CopyTextRowButton {
-   flex-shrink: 0
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents[open]>summary svg.StudioAiYourEventsCaret {
+   transform: rotate(90deg)
```

#### 365. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2356-L2361` → after: `L2081-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2081-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2081-L2085) · [Before (L2356-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2356-L2361)

```diff
- @media(pointer:coarse) {
-   .CopyTextRow .CopyTextRowButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioAiAnswerText .StudioAiMeasureFirst {
+   background-color: rgba(57, 73, 128, .4);
+   border-left: .3rem solid #fcd373;
+   margin: .6rem 0;
+   padding: .45rem .75rem
```

#### 366. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2364-L2365` → after: `L2088-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2088-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2088-L2089) · [Before (L2364-L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2364-L2365)

```diff
- .GameBackgroundScreen.WorldSocialBackgroundScreen {
-   z-index: 10
+ .StudioAiAnswerText .StudioAiMeasureFirst p {
+   margin: .2rem 0 0
```

#### 367. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2368-L2371` → after: `L2092-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2092-L2093) · [Before (L2368-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2368-L2371)

```diff
- .WorldSocialPopup {
-   background-color: #303a59;
-   box-sizing: border-box;
-   color: #fff;
+ .StudioAiAnswerText .StudioAiMeasureFirst p.StudioAiMeasureFirstTitle {
+   align-items: baseline;
```

#### 368. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2373-L2381` → after: `L2095-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2095-L2096) · [Before (L2373-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2373-L2381)

```diff
-   flex-direction: column;
-   gap: .75rem;
-   max-height: calc(100vh - max(1rem, 10vh) - 1rem);
-   max-height: calc(100dvh - max(1rem, 10dvh) - 1rem);
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding: 1rem 1.25rem 1.25rem;
-   text-align: left;
-   width: min(38rem, 94vw)
+   gap: .5rem;
+   margin: 0
```

#### 369. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2384-L2385` → after: `L2099-L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2099-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2099-L2100) · [Before (L2384-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2384-L2385)

```diff
- .WorldSocialPopup:focus {
-   outline: none
+ .StudioAiAnswerText .StudioAiMeasureFirst p.StudioAiMeasureFirstTitle svg {
+   color: #fcd373
```

#### 370. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2388-L2393` → after: `L2103-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2103-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2103-L2104) · [Before (L2388-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2388-L2393)

```diff
- .WorldSocialPopup {
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   scrollbar-color: #3c4b68 #22283b;
-   scrollbar-width: thin
+ .StudioAiAnswerText .StudioAiMeasureFirst p.StudioAiMeasureFirstHint {
+   color: #cfcfcf
```

#### 371. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2396-L2398` → after: `L2107-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2107-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2107-L2114) · [Before (L2396-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2396-L2398)

```diff
- .WorldSocialPopup::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .StudioAiAnswerText .StudioAiMeasureFirst>details>summary {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   list-style: none;
+   margin-top: .3rem
```

#### 372. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2401-L2402` → after: `L2117-L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2117-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2117-L2118) · [Before (L2401-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2401-L2402)

```diff
- .WorldSocialPopup::-webkit-scrollbar-track {
-   background-color: #22283b
+ .StudioAiAnswerText .StudioAiMeasureFirst>details>summary::-webkit-details-marker {
+   display: none
```

#### 373. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2405-L2407` → after: `L2121-L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2121-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2121-L2123) · [Before (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2405-L2407)

```diff
- .WorldSocialPopup::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .StudioAiAnswerText .StudioAiMeasureFirst>details>summary svg.StudioAiMeasureFirstCaret {
+   color: #cfcfcf;
+   transition: transform .15s
```

#### 374. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2410-L2412` → after: `L2126-L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2126-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2126-L2127) · [Before (L2410-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2410-L2412)

```diff
- .WorldSocialPopup {
-   align-self: flex-start;
-   margin-top: max(1rem, 10dvh)
+ .StudioAiAnswerText .StudioAiMeasureFirst>details[open]>summary svg.StudioAiMeasureFirstCaret {
+   transform: rotate(90deg)
```

#### 375. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2415-L2420` → after: `L2130-L2131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2130-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2130-L2131) · [Before (L2415-L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2415-L2420)

```diff
- @media(max-width:600px)and (orientation:portrait) {
-   .WorldSocialPopup {
-     margin-top: max(10dvh, calc(max(var(--notchTop), .25rem) + var(--InGameHeaderRowsHeight, 2.5rem) + .25rem));
-     max-height: calc(66vh - max(10vh, calc(max(var(--notchTop), .25rem) + calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem))));
-     max-height: calc(66dvh - max(10dvh, calc(max(var(--notchTop), .25rem) + calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem))))
-   }
+ .StudioAiAnswerText .StudioAiMeasureFirst ul {
+   margin: .2rem 0 0
```

#### 376. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2423-L2431` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2134-L2135) · [Before (L2423-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2423-L2431)

```diff
- @media(max-height:500px)and (orientation:landscape) {
-   .WorldSocialPopup {
-     gap: .5rem;
-     margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
-     max-height: calc(100vh - var(--InGameHeaderRowsHeight, 2.5rem) - .75rem);
-     max-height: calc(100dvh - var(--InGameHeaderRowsHeight, 2.5rem) - .75rem);
-     padding: .6rem .9rem .9rem;
-     width: min(44rem, 96vw)
-   }
+ .StudioAiAnswerText .StudioAiMeasureFirst.StudioAiMeasureFirstInvite {
+   border-left-color: #85baff
```

#### 377. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2434-L2435` → after: `L2138-L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2138-L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2138-L2139) · [Before (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2434-L2435)

```diff
- .WorldSocialPopup .WorldSocialManageLobby {
-   align-self: center
+ .StudioAiAnswerText .StudioAiMeasureFirst.StudioAiMeasureFirstInvite p.StudioAiMeasureFirstTitle svg {
+   color: #85baff
```

#### 378. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2438-L2439` → after: `L2142-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2142-L2143) · [Before (L2438-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2438-L2439)

```diff
- .WorldSocialPopup .WorldSocialHeader {
-   align-items: center;
+ .StudioAiAnswerText p.StudioAiEffectSize {
+   align-items: baseline;
```

#### 379. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2441-L2451` → after: `L2145-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2145-L2147) · [Before (L2441-L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2441-L2451)

```diff
-   gap: 1rem;
-   justify-content: space-between
- }
- 
- .WorldSocialPopup .WorldSocialHeader .WorldSocialTitle {
-   font-size: 2rem;
-   margin: 0
- }
- 
- .WorldSocialPopup .WorldSocialHeader .WorldSocialClose .NewButton {
-   overflow: visible
+   gap: .6rem;
+   margin-top: .35rem;
+   overflow-wrap: anywhere
```

#### 380. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2454-L2459` → after: `L2150-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2150-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2150-L2152) · [Before (L2454-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2454-L2459)

```diff
- @media(pointer:coarse) {
-   .WorldSocialPopup .WorldSocialHeader .WorldSocialClose .NewButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioAiAnswerText p.StudioAiEffectSize svg {
+   color: #1dd06d;
+   flex-shrink: 0
```

#### 381. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2462-L2468` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2155) · [Before (L2462-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2462-L2468)

```diff
- .WorldSocialPopup .WorldSocialLoadFailed {
-   background: none;
-   background-color: rgba(57, 73, 128, .4);
-   border: none;
-   border-radius: 0;
-   box-sizing: content-box;
-   color: inherit;
+ .StudioAiGuessMark {
```

#### 382. `bundles/bloxd.io/chunks/css/112.css` (Changed code · before: `L2470-L2483` → after: `L2157-L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820aR2157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-518f1cb52f1ab3b5e100923955a6d936bd352f836a1792a79a00d6668f2e820a) · [After (L2157-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/css/112.css#L2157-L2158) · [Before (L2470-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/css/112.css#L2470-L2483)

```diff
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: .5rem .75rem;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
- }
- 
- .WorldSocialPopup .WorldSocialLoadFailed:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
+   font-size: .85em;
+   font-style: italic
```
