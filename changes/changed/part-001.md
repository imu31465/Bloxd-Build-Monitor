# Changed — Bundle Modifications Report (Part 001 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `1 / 76` (**368** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/115.css` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/css/115.css` (567 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058)

#### 1. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1-L2` → after: `L1-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1-L7) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1-L2)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L5-L7` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L10-L12) · [Before (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L5-L7)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html {
-     --touch-hotbar-right-reserve: calc(21.375rem + var(--hud-inset-right))
+ @media(min-width:1201px) {
+   .StudioGamePage {
+     max-width: 80rem
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L11-L14` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L16-L17) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L11-L14)

```diff
- @property --touch-hotbar-ends-spare {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .StudioGamePage .SchematicPage .SchematicPageBody {
+   padding: 2rem
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L17-L20` → after: `L20-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L20-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L20-L27) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L17-L20)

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

#### 5. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L23-L24` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L30-L32) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L23-L24)

```diff
- html.TouchHotbar {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(5.5rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hu … [truncated]
+ .StudioGamePage .StudioGamePageCentredMessage.StudioGamePageError .svg-inline--fa {
+   color: #ffb914;
+   font-size: 3rem
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L27-L30` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L35-L36) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L27-L30)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5r … [truncated]
-   }
+ .StudioGamePage .StudioGamePageCentredMessage.StudioGamePageError div {
+   font-size: 1.25rem
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L33-L34` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L39-L50) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L33-L34)

```diff
- html.TouchHotbarKeysAbove {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--tou … [truncated]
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

#### 8. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L37-L40` → after: `L53-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L53-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L53-L59) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L37-L40)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbarKeysAbove {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (0px)) / 10)), m … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageThumbnail {
+   aspect-ratio: 3/2;
+   border-radius: 0;
+   flex-shrink: 0;
+   height: 8rem;
+   overflow: hidden;
+   position: relative
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L43-L46` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L62-L65) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L43-L46)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10)), min(5.5rem, ( … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageThumbnail .StudioGamePageThumbnailImage {
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L49-L56` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L68-L73) · [Before (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L49-L56)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (0px)) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-i … [truncated]
-   }
- 
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (0px)) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-ri … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo {
+   display: flex;
+   flex: 1 1 20rem;
+   flex-direction: column;
+   gap: .4rem;
+   min-width: 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L59-L62` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L76-L80) · [Before (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L59-L62)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10) + calc(4.4rem + 2px + 0.5rem))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L65-L67` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L83-L89) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L65-L67)

```diff
- html.TouchHotbar {
-   --hotbar-ends-width: calc((clamp(40px, 5.5rem, 52px) + 10px)*2);
-   --touch-hotbar-default-width: calc(10*min(max(min(24px, min(5.5rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - 1.8rem - (var(--hotbar-ends-width))) / 10)), min(5.5rem, (100vw - calc(158px +  … [truncated]
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageTitleGroup {
+   align-items: center;
+   display: flex;
+   flex: 1 1 12rem;
+   flex-wrap: wrap;
+   gap: .75rem;
+   min-width: 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L70-L73` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L92-L95) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L70-L73)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-default-width: calc(10*min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (var(--hotbar-ends-width))) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageTitle {
+   font-size: 1.75rem;
+   margin: 0;
+   word-break: break-word
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L76-L77` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L98-L107) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L76-L77)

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

#### 15. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L80-L81` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L110-L114) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L80-L81)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-h … [truncated]
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu .StudioGamePageLiveCcuDot {
+   animation: StudioGamePageLiveCcuPulse 1.6s ease-in-out infinite;
+   background-color: #1dd06d;
+   height: .45rem;
+   width: .45rem
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L84-L87` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L117-L118) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L84-L87)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (0px)) / 10)), min(5 … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu.StudioGamePageLiveCcuUnknown {
+   color: #cfcfcf
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L90-L93` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L121-L123) · [Before (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L90-L93)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10)), min(5.5rem, (calc … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu.StudioGamePageLiveCcuUnknown .StudioGamePageLiveCcuDot {
+   animation: none;
+   background-color: #838383
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L96-L97` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L126-L132) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L96-L97)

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

#### 19. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L100-L103` → after: `L135-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L135-L141) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L100-L103)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove body {
-     --touch-hotbar-keys-above-reach: calc(var(--touch-hotbar-slots-top) + 166px + clamp(40px, 5.5rem, 52px)*2)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip {
+   background-color: #394980;
+   color: #cfcfcf;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .15rem .6rem;
+   text-transform: uppercase
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L106-L108` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L144-L146) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L106-L108)

```diff
- html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
- html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-   --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 10px + 1.9rem + clamp(40px, 5.5rem, 52px)*2)
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip.StudioGamePageStatusChipPublished {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L111-L116` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L149-L151) · [Before (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L111-L116)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
-   html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-     --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 12px + clamp(40px, 5.5rem, 52px)*2)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip.StudioGamePageStatusChipTakenDown {
+   background-color: hsla(0, 96%, 69%, .15);
+   color: #ff8a80
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L119-L120` → after: `L154-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L154-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L154-L166) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L119-L120)

```diff
- :root {
-   --touch-hotbar-ends-spare: calc(min(max(min(24px, min(5.5rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - 1.8rem - (calc(2 * (clamp(40px, 5.5rem, 52px) + 10px)))) / 10)), min(5.5rem, (100vw - … [truncated]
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

#### 23. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L123-L126` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L169-L171) · [Before (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L123-L126)

```diff
- @media(orientation:portrait) {
-   :root {
-     --touch-hotbar-ends-spare: calc(min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (calc(2 * (clamp(40px, 5.5rem, 52px) + 10px)))) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-ri … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip.StudioGamePageApprovalChipPassed {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L129-L131` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L174-L176) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L129-L131)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   :root {
-     --touch-hotbar-ends-spare: -1px
+ @media(hover:hover) {
+   .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip:hover {
+     filter: brightness(1.2)
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L135-L140` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L180-L181) · [Before (L135-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L135-L140)

```diff
- html.TouchHotbar .BottomMiddleElements {
-   --hotbar-slot: min(max(min(24px, min(5.5rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - 1.8rem - (var(--hotbar-ends-width)))/10)), min(5.5rem, (100vw - calc(158px + var(--notchLeft) + var(-- … [truncated]
-   --hotbar-slots-width: calc(var(--hotbar-slot)*10 + 1.8rem);
-   left: calc((158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left) - var(--touch-hotbar-right-reserve) + var(--hud-inset-right) - var(--hud-inset-left))/2 - .75rem + var(--hud-hotbar-dx, 0)*100vw);
-   position: relative;
-   top: calc(var(--hud-hotbar-dy, 0)*var(--hud-viewport-height))
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip.pad-focused {
+   filter: brightness(1.2)
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L143-L146` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L184-L186) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L143-L146)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(5.5rem, calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 3.3rem - var(--hotbar-ends-width))/10)), min(5.5rem, calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 3.3rem - var(--hotbar-ends-width))/10) * var(--hud-hot … [truncated]
-     left: calc(-.75rem + var(--hud-hotbar-dx, 0)*100vw)
+ @media(hover:none) {
+   .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip:active {
+     filter: brightness(1.2)
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L150-L153` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L190-L195) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L150-L153)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem)/10)), min(5.5rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem)/10) * var(--hud-hotbar-scale, 1)), (calc(100vw - va … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .9rem;
+   gap: .25rem .6rem
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L156-L157` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L198-L201) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L156-L157)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove) .BottomMiddleElements {
-   min-height: calc(clamp(40px, 5.5rem, 52px) + max(0px, 12px - var(--hud-inset-bottom)))
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta>*+:before {
+   content: "•";
+   margin-right: .6rem;
+   opacity: .35
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L160-L173` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L204-L206) · [Before (L160-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L160-L173)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements {
-     --hotbar-keys-reach: calc(clamp(40px, 5.5rem, 52px) + 8px);
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*2 + 10px)
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove .BottomMiddleElements>.BottomScreenMessage {
-     margin-bottom: calc(clamp(40px, 5.5rem, 52px)*2 + 6px)
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen),
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) {
-     --hotbar-keys-reach: calc(var(--touch-keys-above-shift, 0px) + clamp(40px, 5.5rem, 52px) + 8px)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageCategory {
+   color: #cfcfcf
+ }
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L175-L178` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L208-L211) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L175-L178)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys,
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop):not(.HudMove-bag) .BottomMiddleElements.TouchInventoryOpen:not(.KeysAboveUp):not(:has(.ShieldBar)) .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys {
-     left: var(--touch-keys-above-shift, 0)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageCategory span {
+   color: #fff;
+   font-weight: 800
+ }
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L180-L182` → after: `L213-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L213-L216) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L180-L182)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 10px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + .5rem)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePagePublishedAt,
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageUpdatedAt {
+   color: #cfcfcf
+ }
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L184-L186` → after: `L218-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L218-L222) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L184-L186)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 14px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageFavourites {
+   align-items: center;
+   display: flex;
+   font-weight: 800
+ }
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L188-L191` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L224-L226) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L188-L191)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) .HotBarContainer.Touch .TouchInventoryKeys,
-   html.TouchHotbar.TouchHotbarKeysAbove:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements.KeysAboveUp:not(.TouchInventoryOpen) .HotBarContainer.Touch .TouchInventoryKeys.NoAuraBar {
-     bottom: calc(100% + var(--touch-keys-above-rise, 0px))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageFavourites .svg-inline--fa {
+   color: #fc6464;
+   margin-right: .35rem
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L194-L195` → after: `L229-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L229-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L229-L235) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L194-L195)

```diff
- .BottomMiddleElements.TouchInventoryOpen {
-   z-index: 16
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   margin-top: auto;
+   padding-top: .5rem
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L198-L201` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L238-L239) · [Before (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L198-L201)

```diff
- .BottomMiddleElements.TouchInventoryOpen .HotBarRow>:not(.HotBarContainer),
- .BottomMiddleElements.TouchInventoryOpen .SelectedItemName,
- .BottomMiddleElements.TouchInventoryOpen>:not(.HotBarRow, .BottomScreenStatBarList, .AuraBarWrapper) {
-   visibility: hidden
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderActions .ButtonBody {
+   padding: .5rem 1rem
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L204-L207` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L242-L246) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L204-L207)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   .BottomMiddleElements.TouchInventoryOpen>.BottomScreenStatBarList {
-     visibility: hidden
-   }
+ .StudioGamePage .StudioGamePageTabs {
+   display: flex;
+   font-size: 1.6rem;
+   gap: 1rem;
+   padding-left: 1rem
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L210-L211` → after: `L249-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L249-L254) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L210-L211)

```diff
- .HotBarContainer.Touch.PopupOpen .TouchInventoryKeys {
-   visibility: hidden
+ .StudioGamePage .StudioGamePageContent {
+   background-color: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-sizing: border-box;
+   width: 100%
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L214-L215` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L257-L258) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L214-L215)

```diff
- .HotBarContainer.Touch {
-   margin-bottom: max(0px, 12px - var(--hud-inset-bottom))
+ .StudioGamePage .StudioGamePageAi {
+   padding: 2rem 2rem 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L218-L221` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L261-L262) · [Before (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L218-L221)

```diff
- .HotBarContainer.Touch .HotBar {
-   align-items: center;
-   height: auto;
-   width: auto
+ .StudioGamePage .StudioGamePageAiHidden {
+   display: none
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L224-L228` → after: `L265-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L265-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L265-L274) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L224-L228)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem {
-   height: calc(var(--hotbar-slot, 5.5rem) - .5rem);
-   transform-origin: 50% 100%;
-   transition: transform .12s;
-   width: calc(var(--hotbar-slot, 5.5rem) - .5rem)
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

#### 41. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L231-L234` → after: `L277-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L277-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L277-L281) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L231-L234)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected {
-   contain: size layout style;
-   transform: scale(1.1);
-   z-index: 1
+ .StudioOpenedStat {
+   animation: StudioOpenedStatFlash 1.5s ease-out;
+   outline: .2rem solid transparent;
+   outline-offset: .3rem;
+   scroll-margin-top: 1rem
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L237-L242` → after: `L284-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L284-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L284-L288) · [Before (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L237-L242)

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

#### 43. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L245-L249` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L291-L295) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L245-L249)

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

#### 44. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L252-L253` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L298-L299) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L252-L253)

```diff
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before>* {
-     forced-color-adjust: auto
+   to {
+     outline-color: transparent
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L257-L258` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L303-L307) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L257-L258)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:first-child:before {
-   left: -.25rem
+ .StudioTakedownBanner {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L261-L262` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L310-L311) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L261-L262)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:last-child:before {
-   right: -.25rem
+ .StudioTakedownBanner .StudioTakedownBannerTitle {
+   font-weight: 800
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L265-L267` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L314-L315) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L265-L267)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --key-gap-reach: 5px;
-   align-items: flex-end;
+ .StudioTakedownBanner .StudioTakedownBannerReview {
+   align-items: flex-start;
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L269-L272` → after: `L317-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L317-L319) · [Before (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L269-L272)

```diff
-   inset: auto calc(var(--locked-ends-shift, 0px) - clamp(40px, 5.5rem, 52px) - 10px) 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 1
+   flex-direction: column;
+   gap: .4rem;
+   width: 100%
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L275-L279` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L322-L324) · [Before (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L275-L279)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey {
-   --own-gap-reach: calc(var(--key-gap-reach)/var(--key-scale, 1));
-   font-size: calc(clamp(40px, 5.5rem, 52px)*.5);
-   height: clamp(40px, 5.5rem, 52px);
-   width: clamp(40px, 5.5rem, 52px)
+ .StudioTakedownBanner .StudioTakedownBannerReview textarea {
+   box-sizing: border-box;
+   width: 100%
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L282-L288` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L327-L328) · [Before (L282-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L282-L288)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey>.UiItemIcon {
-   align-items: center;
-   align-self: stretch;
-   display: flex;
-   flex: 1 1;
-   justify-content: center;
-   margin: -2px
+ .StudioTakedownBanner .StudioTakedownBannerError {
+   color: #ff8a80
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L291-L297` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L331) · [Before (L291-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L291-L297)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey {
-   align-items: center;
-   background-color: #ffb914;
-   border: 2px solid #0f0f0f;
-   box-shadow: inset 0 1.5px 0 #ffd060, 0 3px 0 #1a1f2e;
-   box-sizing: border-box;
-   color: #fff;
+ .StudioMetricsTab {
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L300-L302` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L334) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L300-L302)

```diff
-   justify-content: center;
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
+   gap: 0
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L305-L307` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L337-L340) · [Before (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L305-L307)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioMetricsTab .StudioMetricsSection {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L310-L315` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L343-L347) · [Before (L310-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L310-L315)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StudioMetricsTab .StudioMetricsSection .StudioMetricsSectionTitle {
+   color: #f2f2f2;
+   font-size: 1.4rem;
+   font-weight: 800;
+   margin: 0
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L318-L321` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L350-L353) · [Before (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L318-L321)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   background-color: #ffc53d;
-   box-shadow: inset 0 1.5px 0 #ffd060, 0 1px 0 #1a1f2e;
-   transform: translateY(2px)
+ .StudioMetricsTab .StudioMetricsSection .StudioMetricsSectionNote {
+   color: #cfcfcf;
+   font-size: .9rem;
+   margin: 0
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L324-L326` → after: `L356-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L356-L360) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L324-L326)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey>.UiItemIcon {
-   margin-right: calc(var(--own-gap-reach)*-1 - 2px);
-   padding-right: var(--own-gap-reach)
+ .StudioMetricsTab .StudioMetricsTabBody {
+   display: flex;
+   flex-direction: column;
+   gap: 2.5rem;
+   padding: 2rem
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L329-L330` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L363-L367) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L329-L330)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   transition: none
+ .StudioMetricsTab .StudioMetricsGrid {
+   grid-gap: 1rem;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(auto-fill, minmax(min(14rem, 100%), 1fr))
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L333-L334` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L370-L373) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L333-L334)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] .ScaleOnHover {
-   color: #fff
+ @media(min-width:1201px) {
+   .StudioMetricsTab .StudioMetricsGrid {
+     grid-template-columns: repeat(3, 1fr)
+   }
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L337-L338` → after: `L376-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L376-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L376-L381) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L337-L338)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.ShopKeyGlow {
-   animation: shopKeyGlow 1.4s ease-in-out 3
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard {
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   display: flex;
+   flex-direction: column
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L341` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L384) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L341)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey {
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody {
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L349-L352` → after: `L387-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L387-L390) · [Before (L349-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L349-L352)

```diff
-   flex-direction: column;
-   justify-content: center;
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
+   flex-grow: 1;
+   gap: .75rem;
+   min-width: 0;
+   padding: 1rem
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L355-L357` → after: `L393-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L393-L396) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L355-L357)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardIcon {
+   color: #ffb914;
+   flex-shrink: 0;
+   font-size: 1.5rem
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L360-L365` → after: `L399-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L399-L406) · [Before (L360-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L360-L365)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardIconImage {
+   -ms-interpolation-mode: nearest-neighbor;
+   height: 2.4rem;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   width: 2.4rem
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L368-L372` → after: `L409-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L409-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L409-L412) · [Before (L368-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L368-L372)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey[data-pressing] {
-   background-color: #5497f1;
-   box-shadow: inset 0 1.5px 0 #75abf4, 0 1px 0 #1a1f2e;
-   transform: translateY(2px);
-   transition: none
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText {
+   display: flex;
+   flex-direction: column;
+   min-width: 0
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L375-L376` → after: `L415-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L415-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L415-L420) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L375-L376)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey {
-   margin-left: auto
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardLabel {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-size: .85rem;
+   gap: .35rem
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L379-L381` → after: `L423-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L423-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L423-L428) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L379-L381)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey>.UiItemIcon {
-   margin-left: calc(var(--own-gap-reach)*-1 - 2px);
-   padding-left: var(--own-gap-reach)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardValue {
+   font-size: 1.3rem;
+   font-weight: 800;
+   line-height: 1.3;
+   min-height: 1.3em;
+   word-break: break-word
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L384-L386` → after: `L431-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L431-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L431-L438) · [Before (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L384-L386)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.Hidden,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.HiddenByDeathScreen {
-   visibility: hidden
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-size: .75rem;
+   gap: .25rem;
+   line-height: 1.3;
+   min-height: 1.3em
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L389-L394` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L441-L442) · [Before (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L389-L394)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys {
-   --key-gap-reach: 3px;
-   align-items: flex-start;
-   flex-direction: column;
-   gap: 6px;
-   inset: auto auto calc(100% + 4px + 1.9rem) 0
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange.StudioMetricCardChangeUp {
+   color: #1dd06d
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L397-L398` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L445-L446) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L397-L398)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.NoAuraBar {
-   bottom: calc(100% + 4px)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange.StudioMetricCardChangeDown {
+   color: #ff8a80
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L401-L411` → after: `L449-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L449-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L449-L460) · [Before (L401-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L401-L411)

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
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardComparison {
+   align-items: center;
+   background-color: hsla(0, 0%, 64%, .15);
+   color: #a4a4a4;
+   display: flex;
+   font-size: .75rem;
+   gap: .25rem;
+   justify-content: center;
+   line-height: 1.3;
+   min-height: 1.3em;
+   padding: .4rem 1rem
+ }
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L413-L415` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L462-L463) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L413-L415)

```diff
-   .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.InventoryOpen.NoAuraBar {
-     bottom: calc(100% + 3rem + 6px)
-   }
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardComparison.StudioMetricCardComparisonAhead {
+   color: #1dd06d
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L418-L419` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L466-L467) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L418-L419)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys .TouchInventoryKey.BagKey {
-   margin-left: 0
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardComparison.StudioMetricCardComparisonBehind {
+   color: #ff8a80
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L422-L426` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L470-L471) · [Before (L422-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L422-L426)

```diff
- .HotBarContainer.Touch .SelectedItemName {
-   bottom: calc(100% + 4.9rem + 4px);
-   margin-bottom: 0;
-   margin-left: var(--hotbar-keys-reach, 0);
-   width: calc(var(--hotbar-slots-width, 42rem) - var(--hotbar-keys-reach, 0px))
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank {
+   border-color: var(--studioTopRankColour)
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L429-L431` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L474-L475) · [Before (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L429-L431)

```diff
- .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-   bottom: calc(100% + 3rem + 4px);
-   margin-bottom: 0
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank .StudioMetricCardValue {
+   color: var(--studioTopRankColour)
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L434-L438` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L478-L479) · [Before (L434-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L434-L438)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .HotBarContainer.Touch .SelectedItemName {
-     left: 0;
-     width: calc(var(--hotbar-slots-width, 42rem) - min(10px, 2.9vw)*13.25 + .75rem - 4px)
-   }
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank1 {
+   --studioTopRankColour: #5ce1d8
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L441-L446` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L482-L483) · [Before (L441-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L441-L446)

```diff
- .BottomMiddleElements.NameOverSlots .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-   bottom: calc(100% + var(--hotbar-slot, 5.5rem)*.1 + .25rem + 4px);
-   margin-left: 0;
-   margin-right: calc(var(--hotbar-slots-width, 42rem) - var(--selected-name-room));
-   overflow-wrap: anywhere;
-   width: var(--selected-name-room)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank2 {
+   --studioTopRankColour: #ffb914
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L449-L452` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L486-L487) · [Before (L449-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L449-L452)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .BottomMiddleElements.NameOverSlots .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-     width: min(var(--hotbar-slots-width, 42rem) - 13.25*min(10px, 2.9vw) + .75rem - 4px, var(--selected-name-room))
-   }
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank3 {
+   --studioTopRankColour: #cfcfcf
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L455-L458` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L490-L491) · [Before (L455-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L455-L458)

```diff
- .HudHide-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey,
- .HudHide-inventory .HotBarContainer.Touch .TouchInventoryKeys,
- .HudHide-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   visibility: hidden
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardPlaceholder .StudioMetricCardIcon {
+   color: #cfcfcf
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L461-L463` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L494-L495) · [Before (L461-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L461-L463)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --shop-key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-shop-scale, 1) + var(--hud-inventory-scale, var(--hud-shop-scale))*0);
-   --bag-key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-bag-scale, 1) + var(--hud-inventory-scale, var(--hud-bag-scale))*0)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardPlaceholder .StudioMetricCardValue {
+   opacity: .6
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L466-L469` → after: `L498-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L498-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L498-L505) · [Before (L466-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L466-L469)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys.InventoryOpen {
-   --shop-ring-clear-x: 0px;
-   --shop-ring-clear-y: 0px;
-   --shop-ring-clear-on: initial
+ .StudioMetricsTab .StudioMetricsBanner {
+   align-items: center;
+   background-color: rgba(255, 185, 20, .12);
+   border-left: .2rem solid #ffb914;
+   display: flex;
+   font-size: .9rem;
+   gap: .75rem;
+   padding: .75rem 1rem
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L472-L474` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L508-L510) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L472-L474)

```diff
- .HotBarContainer.Touch .TouchInventoryKey {
-   --key-tap-growth: calc(max(0px, 36px / var(--key-scale) - 100%)*-1);
-   scale: var(--key-scale)
+ .StudioMetricsTab .StudioMetricsBannerWarning {
+   background-color: rgba(255, 185, 20, .12);
+   border-left-color: #ffb914
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L477-L478` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L513-L514) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L477-L478)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   --key-scale: var(--shop-key-scale)
+ .StudioMetricsTab .StudioMetricsBannerWarning svg {
+   color: #ffb914
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L481-L482` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L517-L519) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L481-L482)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey {
-   --key-scale: var(--bag-key-scale)
+ .StudioMetricsTab .StudioMetricsBannerError {
+   background-color: rgba(227, 79, 79, .12);
+   border-left-color: #e34f4f
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L485-L487` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L522-L523) · [Before (L485-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L485-L487)

```diff
- .HotBarContainer.Touch .TouchInventoryKey>.UiItemIcon:after {
-   content: "";
-   position: absolute
+ .StudioMetricsTab .StudioMetricsBannerError svg {
+   color: #e34f4f
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L490-L491` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L526-L529) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L490-L491)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) 0 0 var(--key-tap-growth)
+ .StudioMetricsTab .StudioMetricsRangeTabs {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L494-L495` → after: `L532-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L532-L536) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L494-L495)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+ .StudioMetricsTab .StudioMetricsCharts {
+   grid-gap: 1rem;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(auto-fit, minmax(min(24rem, 100%), 1fr))
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L498-L499` → after: `L539-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L539-L543) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L498-L499)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   transform-origin: 100% 100%
+ .StudioMetricsTab .StudioMetricsChartsError {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L502-L504` → after: `L546-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L546-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L546-L548) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L502-L504)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey,
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey {
-   transform-origin: 0 100%
+ .StudioMetricsTab .StudioMetricsChartsError .svg-inline--fa {
+   color: #ffb914;
+   font-size: 1.5rem
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L507-L508` → after: `L551-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L551-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L551-L556) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L507-L508)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-   translate: var(--shop-ring-clear-x, 0) calc(calc(clamp(40px, 5.5rem, 52px) + 6px - max(var(--bag-key-scale, var(--shop-ring-clear-on)) * clamp(40px, 5.5rem, 52px) + 6px, 36px)) + var(--shop-ring-clear-y, 0px))
+ .StudioStatsBarChartFilters {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .35rem;
+   justify-content: flex-end
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L511-L513` → after: `L559-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L559-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L559-L563) · [Before (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L511-L513)

```diff
- .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-   --locked-ends-shift: calc((var(--hotbar-slots-width) - var(--locked-ends-width))/2);
-   --locked-ends-width: calc(10*min(max(min(24px, min(5.5rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - 1.8rem - (var(--hotbar-ends-width))) / 10)), min(5.5rem, (100vw - calc(158px + var(--not … [truncated]
+ .StudioStatsBarChartFilters .StudioStatsBarChartFiltersHint {
+   color: #cfcfcf;
+   flex-basis: 100%;
+   font-size: .8rem;
+   text-align: left
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L516-L519` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L566-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L566-L570) · [Before (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L516-L519)

```diff
- @media(orientation:portrait) {
-   .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-     --locked-ends-width: calc(10*min(max(min(24px, min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem - (var(--hotbar-ends-width))) / 10)), min(5.5rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem … [truncated]
-   }
+ .StudioStatsBarChartFilters .StudioStatsBarChartNameFilter {
+   min-width: 0;
+   padding: .4em .6em;
+   text-align: left;
+   width: 9rem
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L522-L523` → after: `L573-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L573-L575) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L522-L523)

```diff
- .HudMove-inventory .HotBarContainer.Touch .TouchInventoryKeys {
-   translate: calc(var(--hud-inventory-dx, 0)*100vw) calc(var(--hud-inventory-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsBarChartFilters .Dropdown-root,
+ .StudioStatsBarChartFilters .StudioEventPickerDropdown {
+   min-width: 0
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L526-L527` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L578-L579) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L526-L527)

```diff
- .HudMove-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   translate: calc(var(--hud-shop-dx, 0)*100vw) calc(var(--hud-shop-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsBarChartFilters .BloxdDropdownControl {
+   padding: .4em 2.5em .4em .6em
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L530-L531` → after: `L582-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L582-L585) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L530-L531)

```diff
- .HudMove-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey {
-   translate: calc(var(--hud-bag-dx, 0)*100vw) calc(var(--hud-bag-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsBarChartFilters .BloxdDropdownControl .Dropdown-placeholder {
+   overflow-wrap: anywhere;
+   white-space: normal;
+   width: auto
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L534-L535` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L588-L593) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L534-L535)

```diff
- .HudMove-shop .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-   translate: calc(var(--shop-ring-clear-x, 0px) + var(--hud-shop-dx, 0)*100vw) calc(clamp(40px, 5.5rem, 52px) + 6px - max(var(--bag-key-scale, 1) * clamp(40px, 5.5rem, 52px) + 6px, 36px) + var(--shop-ring-clear-y, 0px) + var(--hud-shop-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsBarChartFilters .BloxdDropdownMenu {
+   left: auto;
+   max-width: var(--studio-filter-menu-max-width, none);
+   min-width: 100%;
+   right: 0;
+   width: max-content
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L538-L539` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L596-L598) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L538-L539)

```diff
- .HotBarContainer.Touch .TouchInventoryKey {
-   opacity: var(--hud-key-opacity, 1)
+ .StudioStatsBarChartFilters .BloxdDropdownMenu .Dropdown-option {
+   overflow-wrap: anywhere;
+   white-space: normal
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L542-L544` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L601-L602) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L542-L544)

```diff
- .HotBarContainer.Touch .TouchInventoryKey[data-pressing] {
-   opacity: 1;
-   transition: none
+ .StudioStatsChart.StudioStatsBarChart .StudioStatsChartCanvas {
+   height: auto
```

#### 98. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L547-L550` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L605-L607) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L547-L550)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-shop:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-     translate: calc(var(--touch-keys-above-shift, 0px)*-1 + var(--hud-shop-dx, 0)*100vw) calc(clamp(40px, 5.5rem, 52px) + 6px - max(var(--bag-key-scale, 1) * clamp(40px, 5.5rem, 52px) + 6px, 36px) + var(--touch-keys-above-moved-drop, 0px) + var(--hud-shop-dy, 0)*var(--hud-viewpor … [truncated]
-   }
+ .StudioStatsChart.StudioStatsBarChart .StudioStatsBarChartScroll {
+   overflow: hidden
+ }
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L552-L554` → after: `L609-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L609-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L609-L617) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L552-L554)

```diff
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-bag:not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.BagKey {
-     translate: calc(var(--touch-keys-above-shift, 0px)*-1 + var(--hud-bag-dx, 0)*100vw) calc(var(--touch-keys-above-moved-drop, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
-   }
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

#### 100. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L557-L558` → after: `L620-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L620-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L620-L625) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L557-L558)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
+ .StudioStatsChart .StudioStatsChartHeader {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: space-between
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L561-L562` → after: `L628-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L628-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L628-L633) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L561-L562)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-   margin-bottom: clamp(40px, 5.5rem, 52px)
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
+   font-weight: 800;
+   gap: .4rem
```

#### 102. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L565-L566` → after: `L636-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L636-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L636-L643) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L565-L566)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartHeaderActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   gap: .35rem;
+   justify-content: flex-end;
+   margin-left: auto
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L569-L570` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L646-L647) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L569-L570)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen).ShopOverSlots {
-   --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px)
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartHeaderActions .StudioStatsChartSampleSize {
+   color: #cfcfcf
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L573-L574` → after: `L650-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L650-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L650-L655) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L573-L574)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
+ .StudioStatsChart .StudioStatsChartFilters {
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   gap: .35rem;
+   justify-content: flex-end
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L577-L578` → after: `L658-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L658-L664) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L577-L578)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements:not(.TouchInventoryOpen):not(.ShopOverSlots):not(.ShopAboveUp) {
-   padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) - clamp(40px, 5.5rem, 52px))
+ .StudioStatsChart .StudioStatsChartPlaceholder {
+   align-items: center;
+   display: flex;
+   font-style: italic;
+   height: var(--studio-chart-height, 14rem);
+   justify-content: center;
+   opacity: .7
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L581-L582` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L667-L668) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L581-L582)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) {
-   top: 0
+ .StudioStatsChart .StudioStatsChartCanvas {
+   height: var(--studio-chart-height, 14rem)
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L585-L590` → after: `L671-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L671-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L671-L676) · [Before (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L585-L590)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-   --touch-shop-above: 1;
-   --key-gap-reach: 0px;
-   bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + var(--shop-ring-clear-y, 0px)*-1);
-   position: absolute;
-   right: 0
+ .StudioStatsChart .StudioStatsChartLegend {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .75rem;
+   gap: .75rem
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L593-L597` → after: `L679-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L679-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L679-L683) · [Before (L593-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L593-L597)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-   bottom: calc(100% + 4px + 1.9rem);
-   left: calc(clamp(40px, 5.5rem, 52px) + 10px + var(--touch-shop-above-shift, 0px));
-   right: auto;
-   transform-origin: 0 100%
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry {
+   align-items: center;
+   display: flex;
+   gap: .35rem;
+   min-width: 0
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L600-L601` → after: `L686-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L686-L689) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L600-L601)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendSwatch {
+   flex-shrink: 0;
+   height: .2rem;
+   width: .8rem
```

#### 110. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L604-L605` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L692-L694) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L604-L605)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-   bottom: calc(100% + 4px)
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendSwatch.StudioStatsChartLegendSwatchComparison {
+   background-image: linear-gradient(90deg, currentColor 60%, transparent 0);
+   background-size: .3rem 100%
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L608-L610` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L697-L700) · [Before (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L608-L610)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
- html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory):not(.HudMove-shop) .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-   bottom: calc(100% + var(--touch-shop-above-rise, 0px) + var(--shop-ring-clear-y, 0px)*-1)
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendSwatch.StudioStatsChartLegendSwatchComparisonBand {
+   background-color: currentColor;
+   height: .55rem;
+   opacity: .35
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L613-L616` → after: `L703-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L703-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L703-L710) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L613-L616)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
-   }
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove {
+   align-items: center;
+   color: #a4a4a4;
+   cursor: pointer;
+   display: flex;
+   font-size: .65rem;
+   padding: .1rem
+ }
```

#### 113. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L618-L619` → after: `L712-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L712-L714) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L618-L619)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: clamp(40px, 5.5rem, 52px)
+ @media(hover:hover) {
+   .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove:hover {
+     color: #fff
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L622-L624` → after: `L718-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L718-L720) · [Before (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L622-L624)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
-   }
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove.pad-focused {
+   color: #fff
+ }
```

#### 115. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L626-L627` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L722-L724) · [Before (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L626-L627)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen).ShopOverSlots {
-     --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px)
+ @media(hover:none) {
+   .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove:active {
+     color: #fff
```

#### 116. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L630-L632` → after: `L728-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L728-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L728-L732) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L630-L632)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
-   }
+ .StudioStatsChart .StudioStatsChartFooter {
+   align-items: flex-end;
+   display: flex;
+   gap: .75rem
+ }
```

#### 117. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L634-L636` → after: `L734-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L734-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L734-L737) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L634-L636)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements:not(.TouchInventoryOpen):not(.ShopOverSlots):not(.ShopAboveUp) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) - clamp(40px, 5.5rem, 52px))
-   }
+ .StudioStatsChart .StudioStatsChartFooter .StudioStatsChartLegend {
+   flex: 1 1;
+   min-width: 0
+ }
```

#### 118. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L638-L640` → after: `L739-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L739-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L739-L743) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L638-L640)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) {
-     top: 0
-   }
+ .StudioStatsChart .StudioStatsChartFooter .StudioStatsChartFooterActions {
+   display: flex;
+   gap: .35rem;
+   margin-left: auto
+ }
```

#### 119. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L642-L648` → after: `L745-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L745-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L745-L748) · [Before (L642-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L642-L648)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-     --touch-shop-above: 1;
-     --key-gap-reach: 0px;
-     bottom: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-bag-scale, 1)) + 6px + var(--shop-ring-clear-y, 0px)*-1);
-     position: absolute;
-     right: 0
-   }
+ .StudioStatsChart .StudioStatsChartMarkerLabel {
+   fill: #a4a4a4;
+   font-size: .7rem
+ }
```

#### 120. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L650-L655` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L750-L756) · [Before (L650-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L650-L655)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + 4px + 1.9rem);
-     left: calc(clamp(40px, 5.5rem, 52px) + 10px + var(--touch-shop-above-shift, 0px));
-     right: auto;
-     transform-origin: 0 100%
-   }
+ .StudioStatsChart .StudioStatsChartTooltip {
+   background-color: #394980;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   padding: .4rem .6rem
+ }
```

#### 121. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L657-L659` → after: `L758-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L758-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L758-L761) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L657-L659)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-     inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
-   }
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipTitle {
+   color: #cfcfcf;
+   font-size: .75rem
+ }
```

#### 122. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L661-L663` → after: `L763-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L763-L766) · [Before (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L661-L663)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopOverSlots .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + 4px)
-   }
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipValue {
+   font-size: .95rem;
+   font-weight: 800
+ }
```

#### 123. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L665-L668` → after: `L768-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L768-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L768-L770) · [Before (L665-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L665-L668)

```diff
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen) .TouchInventoryKey.ShopKey,
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).HudMove-shop .BottomMiddleElements.ShopAboveUp .HotBarContainer.Touch .TouchInventoryKeys:not(.InventoryOpen).NoAuraBar .TouchInventoryKey.ShopKey {
-     bottom: calc(100% + var(--touch-shop-above-rise, 0px) + var(--shop-ring-clear-y, 0px)*-1)
-   }
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipSub {
+   color: #cfcfcf;
+   font-size: .75rem
```

#### 124. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L671-L675` → after: `L773-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L773-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L773-L777) · [Before (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L671-L675)

```diff
- @keyframes shopKeyGlow {
-   50% {
-     filter: drop-shadow(0 0 .8rem #ffb914);
-     outline: 3px solid #fff
-   }
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipLine {
+   align-items: center;
+   display: flex;
+   font-size: .75rem;
+   gap: .35rem
```

#### 125. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L678` → after: `L780-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L780-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L780-L784) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L678)

```diff
- @keyframes newItemSparkle {
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipLine .StudioStatsChartTooltipLineSwatch {
+   flex-shrink: 0;
+   height: .5rem;
+   width: .5rem
+ }
```

#### 126. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L680-L683` → after: `L786-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L786-L789) · [Before (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L680-L683)

```diff
-   0%,
-   to {
-     transform: scale(1)
-   }
+ .StudioSmallIconButton {
+   flex-shrink: 0;
+   font-size: .8rem
+ }
```

#### 127. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L685-L687` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L791-L792) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L685-L687)

```diff
-   50% {
-     transform: scale(1.3)
-   }
+ .StudioEventGraph {
+   --studio-chart-height: 24rem
```

#### 128. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L690` → after: `L795-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L795-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L795-L802) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L690)

```diff
- .InvenItem {
+ .StudioEventGraph.StudioEventGraphFullscreen .StudioStatsChartCanvas,
+ .StudioEventGraph.StudioEventGraphFullscreen .StudioStatsChartPlaceholder {
+   flex: 1 1;
+   height: auto;
+   min-height: 0
+ }
+ 
+ .StudioEventGraph .StudioEventFlowCheckbox {
```

#### 129. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L700-L702` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L805-L806) · [Before (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L700-L702)

```diff
-   height: var(--inven-item-dim, 4rem);
-   justify-content: center;
-   width: var(--inven-item-dim, 4rem)
+   gap: .35rem;
+   margin-right: auto
```

#### 130. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L705-L708` → after: `L809-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L809-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L809-L813) · [Before (L705-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L705-L708)

```diff
- @media(hover:hover) {
-   .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
-   }
+ .StudioEventGraph .StudioEventFlowCheckbox label {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .35rem
```

#### 131. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L711-L712` → after: `L816-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L816-L820) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L711-L712)

```diff
- .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
+ .StudioEventGraph .StudioEventGraphViewport {
+   height: 100%;
+   overflow: hidden;
+   position: relative;
+   width: 100%
```

#### 132. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L715-L718` → after: `L823-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L823-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L823-L829) · [Before (L715-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L715-L718)

```diff
- @media(hover:none) {
-   .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphEmptyMessage {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-style: italic;
+   height: 100%;
+   justify-content: center
```

#### 133. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L721-L722` → after: `L832-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L832-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L832-L839) · [Before (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L721-L722)

```diff
- .InvenItem.Highlighted {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 65%, #fff)
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg {
+   cursor: grab;
+   display: block;
+   height: 100%;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none;
+   width: 100%
```

#### 134. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L725-L728` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L842-L843) · [Before (L725-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L725-L728)

```diff
- @media(hover:hover) {
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgPanning {
+   cursor: grabbing
```

#### 135. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L731-L732` → after: `L846-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L846-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L846-L849) · [Before (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L731-L732)

```diff
- .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgCanRemoveEdge .StudioEventGraphEdge,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgCanRemoveEdge .StudioEventGraphEdgeLabel,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgCanRemoveNode .StudioEventGraphNode {
+   cursor: pointer
```

#### 136. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L735-L738` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L852-L854) · [Before (L735-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L735-L738)

```diff
- @media(hover:none) {
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgCanAddEdge .StudioEventGraphNode,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgDrafting {
+   cursor: crosshair
```

#### 137. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L741-L748` → after: `L857-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L857-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L857-L862) · [Before (L741-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L741-L748)

```diff
- .InvenItem .InvenItemNewDot {
-   animation: newItemSparkle .9s ease-in-out 2;
-   height: 1.25rem;
-   pointer-events: none;
-   position: absolute;
-   right: .1rem;
-   top: .1rem;
-   width: 1.25rem
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeDraft {
+   fill: none;
+   stroke: #f2f2f2;
+   stroke-width: 2;
+   stroke-dasharray: 6 4;
+   pointer-events: none
```

#### 138. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L751-L755` → after: `L865-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L865-L866) · [Before (L751-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L751-L755)

```diff
- .InvenItem .InvenItemNewDot:after,
- .InvenItem .InvenItemNewDot:before {
-   clip-path: polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%);
-   content: "";
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeDraft.StudioEventGraphEdgeDraftInvalid {
+   stroke: #e34f4f
```

#### 139. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L758-L760` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L869-L870) · [Before (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L758-L760)

```diff
- .InvenItem .InvenItemNewDot:before {
-   background-color: #1a1f2e;
-   inset: 0
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge {
+   opacity: .55
```

#### 140. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L763-L765` → after: `L873-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L873-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L873-L875) · [Before (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L763-L765)

```diff
- .InvenItem .InvenItemNewDot:after {
-   background-color: #fff;
-   inset: .13rem
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeLine {
+   fill: none;
+   stroke: #2e80ee
```

#### 141. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L768-L771` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L878-L879) · [Before (L768-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L768-L771)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .InvenItem .InvenItemNewDot {
-     animation: none
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeArrow {
+   fill: #2e80ee
```

#### 142. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L774-L776` → after: `L882-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L882-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L882-L885) · [Before (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L774-L776)

```diff
- .InvenItem .ItemAmount {
-   font-size: min(max(9px, var(--inven-item-dim, 4rem)*.35), (var(--inven-item-dim, 4rem) - min(5px, max(1px, var(--inven-item-dim, 4rem) - 23px)) - 2px)/(.6*var(--item-amount-chars, 1)));
-   right: min(5px, max(1px, var(--inven-item-dim, 4rem) - 23px))
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeHitArea {
+   fill: none;
+   stroke: transparent;
+   pointer-events: stroke
```

#### 143. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L779-L785` → after: `L888-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L888-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L888-L889) · [Before (L779-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L779-L785)

```diff
- .InvenItem .HotbarItemNumber {
-   font-size: .95rem;
-   left: .2rem;
-   line-height: 1.2;
-   pointer-events: none;
-   position: absolute;
-   top: 0
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted {
+   opacity: .95
```

#### 144. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L788-L796` → after: `L892-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L892-L893) · [Before (L788-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L788-L796)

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
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted .StudioEventGraphEdgeLine {
+   stroke: #ad50e3
```

#### 145. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L799-L808` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L896-L897) · [Before (L799-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L799-L808)

```diff
- .CraftItemFlyAnimation {
-   align-items: center;
-   display: flex;
-   height: 4rem;
-   pointer-events: none;
-   position: fixed;
-   transform: translate(-50%, -50%);
-   transition: left var(--fly-duration) ease-out, top var(--fly-duration) ease-out;
-   width: 4rem;
-   z-index: 17
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted .StudioEventGraphEdgeArrow {
+   fill: #ad50e3
```

#### 146. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L811-L812` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L900-L901) · [Before (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L811-L812)

```diff
- .CraftItemFlyAnimation.Waiting {
-   visibility: hidden
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeDimmed {
+   opacity: .15
```

#### 147. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L815-L817` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L904-L905) · [Before (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L815-L817)

```diff
- .CraftItemFlyAnimation.Ingredient {
-   transform: translate(-50%, -50%) scale(.8);
-   transition: left var(--fly-duration) ease-in-out, top var(--fly-duration) ease-in-out, transform var(--fly-duration) ease-in, opacity var(--fly-duration) ease-in
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgePending .StudioEventGraphEdgeLine {
+   stroke-dasharray: 4 3
```

#### 148. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L820-L822` → after: `L908-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L908-L911) · [Before (L820-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L820-L822)

```diff
- .CraftItemFlyAnimation.Ingredient.Arrived {
-   opacity: .6;
-   transform: translate(-50%, -50%) scale(.45)
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel rect {
+   fill: #22283b;
+   stroke: #2e80ee;
+   stroke-width: 1
```

#### 149. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L825-L840` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L914-L915) · [Before (L825-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L825-L840)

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
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel text {
+   fill: #f2f2f2
```

#### 150. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L843-L844` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L918-L919) · [Before (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L843-L844)

```diff
- .Crosshair.Touch {
-   font-size: max(1.3rem, 18px)
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelHighlighted rect {
+   stroke: #ad50e3
```

#### 151. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L847-L848` → after: `L922-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L922-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L922-L923) · [Before (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L847-L848)

```diff
- .GunCrosshairWrapper {
-   transition: opacity .2s
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelDimmed {
+   opacity: .35
```

#### 152. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L851-L856` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L926-L927) · [Before (L851-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L851-L856)

```diff
- .GunCrosshair {
-   background-color: #fff;
-   border: 1px solid #000;
-   position: fixed;
-   transition: transform .2s ease-out;
-   z-index: 1
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelPending text {
+   opacity: .5
```

#### 153. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L859-L895` → after: `L930-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L930-L933) · [Before (L859-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L859-L895)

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
- }
- 
- .GunCrosshairOverlayWrapper .GunCrosshairOverlay {
-   background-color: #000;
- ... (21 more removed lines; see GitHub link above)
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode rect {
+   fill: #22283b;
+   stroke: #2e80ee;
+   stroke-width: 1.5
```

#### 154. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L898-L916` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L936-L937) · [Before (L898-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L898-L916)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine2 {
-   border-left: 1px dashed #000;
-   height: 100%;
-   left: 50%;
-   top: 0;
-   translate: -25% 0;
-   width: 1px
- }
- 
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayDot {
-   border: 1px solid rgba(204, 20, 20, .5);
-   border-radius: 50%;
-   box-sizing: border-box;
-   height: 5px;
-   left: 50%;
-   position: absolute;
- ... (3 more removed lines; see GitHub link above)
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeName {
+   fill: #f2f2f2
```

#### 155. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L919-L920` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L940-L942) · [Before (L919-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L919-L920)

```diff
- .Crosshair.CrosshairInPreview {
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeDetail,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeValue {
+   fill: #cfcfcf
```

#### 156. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L923-L927` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L945-L946) · [Before (L923-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L923-L927)

```diff
- .CrosshairShapes {
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   z-index: 1
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodePending .StudioEventGraphNodeValue {
+   opacity: .5
```

#### 157. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L930-L932` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L949-L950) · [Before (L930-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L930-L932)

```diff
- .CrosshairShapes.CrosshairInPreview {
-   position: absolute;
-   z-index: auto
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDraftSource rect {
+   stroke: #f2f2f2
```

#### 158. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L935-L939` → after: `L953-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L953-L955) · [Before (L935-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L935-L939)

```diff
- .CrosshairShapes .CrosshairPart,
- .CrosshairShapes .CrosshairRing,
- .CrosshairShapes .CrosshairShapesOrigin,
- .CrosshairShapes .CrosshairShapesPress {
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeOpened rect {
+   stroke: #ffb914;
+   stroke-width: 3
```

#### 159. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L942-L944` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L958-L960) · [Before (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L942-L944)

```diff
- .CrosshairShapes .CrosshairShapesPress {
-   left: 0;
-   top: 0
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeHighlighted rect {
+   fill: #453265;
+   stroke: #ad50e3
```

#### 160. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L947-L948` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L963-L964) · [Before (L947-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L947-L948)

```diff
- .CrosshairShapes.CrosshairSpreads [data-arm] {
-   transition: left .2s ease-out, top .2s ease-out
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDropTarget rect {
+   stroke: #1dd06d
```

#### 161. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L951-L954` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L967-L968) · [Before (L951-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L951-L954)

```diff
- .CrosshairShapes .CrosshairRing {
-   border-radius: 50%;
-   border-style: solid;
-   box-sizing: border-box
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDropTargetInvalid rect {
+   stroke: #e34f4f
```

#### 162. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L957-L958` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L971) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L957-L958)

```diff
- .Chat {
-   align-items: stretch;
+ .StudioEventValues {
```

#### 163. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L961-L970` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L974) · [Before (L961-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L961-L970)

```diff
-   min-height: 0;
-   overflow-wrap: break-word;
-   position: relative;
-   word-break: break-word;
-   z-index: 5
- }
- 
- .Chat.UnderTouchInventory:not(.Chatting) .ChatMessages,
- .Chat.UnderTouchInventory:not(.Chatting) .ChatMessages * {
-   visibility: hidden
+   gap: .75rem
```

#### 164. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L973-L974` → after: `L977-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L977-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L977-L978) · [Before (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L973-L974)

```diff
- .Chat .ChatIcons {
-   bottom: -.5rem;
+ .StudioEventValues .StudioEventValuesHeader {
+   align-items: center;
```

#### 165. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L976-L1005` → after: `L980-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L980-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L980-L982) · [Before (L976-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L976-L1005)

```diff
-   pointer-events: none;
-   position: absolute;
-   transform: translateY(100%);
-   z-index: 1
- }
- 
- .HudMove-chat .Chat .ChatIcons {
-   translate: calc(var(--hud-chat-dx, 0)*100vw) calc(var(--hud-chat-dy, 0)*var(--hud-viewport-height))
- }
- 
- .HudHide-chat .Chat .ChatIcons {
-   display: none
- }
- 
- .Chat .ChatIconWrapper {
-   background: none;
- ... (14 more removed lines; see GitHub link above)
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: space-between
```

#### 166. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1008-L1013` → after: `L985-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L985-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L985-L988) · [Before (L1008-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1008-L1013)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatIconWrapper:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioEventValues .StudioEventValuesHeader .StudioEventValuesMeasure {
+   align-items: center;
+   display: flex;
+   gap: .4rem
```

#### 167. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1016-L1018` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L991-L992) · [Before (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1016-L1018)

```diff
- .Chat .ChatIconWrapper .ChatIcon {
-   font-size: max(min(24px, 2rem), 2rem*var(--hud-chat-scale, 1));
-   padding: .5rem .8rem
+ .StudioEventValues .StudioEventValuesHeader .StudioStatsBarChartFilters {
+   font-size: .85rem
```

#### 168. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1021-L1022` → after: `L995-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L995-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L995-L998) · [Before (L1021-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1021-L1022)

```diff
- .Chat .ChatInputWrapper {
-   background-color: rgba(34, 40, 59, .6);
+ .StudioEventValues .StudioEventValuesMessage {
+   align-items: center;
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
```

#### 169. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1024-L1025` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1000) · [Before (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1024-L1025)

```diff
-   bottom: -.5rem;
-   box-sizing: border-box;
+   color: #cfcfcf;
```

#### 170. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1027-L1031` → after: `L1002-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1002-L1006) · [Before (L1027-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1027-L1031)

```diff
-   gap: .3rem;
-   margin-top: .5rem;
-   position: absolute;
-   transform: translateY(100%) translateZ(0);
-   width: var(--chat-column-width)
+   font-style: italic;
+   justify-content: center;
+   min-height: 14rem;
+   padding: 1.5rem 1rem;
+   text-align: center
```

#### 171. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1034` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1009) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1034)

```diff
- .Chat .ChatInputWrapper .ChatInputChannel {
+ .StudioEventValues .StudioEventValuesWorthALook {
```

#### 172. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1044-L1056` → after: `L1012-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1012-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1012-L1014) · [Before (L1044-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1044-L1056)

```diff
-   flex-grow: 0;
-   flex-shrink: 0;
-   font: inherit;
-   font-size: 1.5rem;
-   justify-content: center;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   min-width: 3.5rem;
-   padding: 0 .5rem;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+   flex-wrap: wrap;
+   font-size: .8rem;
+   gap: .4rem
```

#### 173. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1059-L1064` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1017-L1018) · [Before (L1059-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1059-L1064)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatInputWrapper .ChatInputChannel {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesWorthALookLabel {
+   color: #cfcfcf
```

#### 174. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1067-L1068` → after: `L1021-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1021-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1021-L1029) · [Before (L1067-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1067-L1068)

```diff
- .Chat .ChatInputWrapper .ChatInputChannelGlyph {
-   align-self: center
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

#### 175. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1071-L1081` → after: `L1032-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1032-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1032-L1035) · [Before (L1071-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1071-L1081)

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
+ @media(hover:hover) {
+   .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag:hover {
+     background-color: rgba(255, 185, 20, .24)
+   }
```

#### 176. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1084-L1085` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1038-L1039) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1084-L1085)

```diff
- .Chat .ChatInputWrapper .ChatInput::placeholder {
-   color: #cfcfcf
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag.pad-focused {
+   background-color: rgba(255, 185, 20, .24)
```

#### 177. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1088-L1090` → after: `L1042-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1042-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1042-L1044) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1088-L1090)

```diff
- @media(max-width:1200px) {
-   .Chat .ChatInputWrapper .ChatInput {
-     font-size: 2rem
+ @media(hover:none) {
+   .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag:active {
+     background-color: rgba(255, 185, 20, .24)
```

#### 178. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1094-L1099` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1048-L1049) · [Before (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1094-L1099)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatInputWrapper .ChatInput {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag.StudioEventValuesFlagSelected {
+   border-color: #ffb914
```

#### 179. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1102-L1107` → after: `L1052-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1052-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1052-L1057) · [Before (L1102-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1102-L1107)

```diff
- .FloatingActions {
-   align-items: stretch;
-   background-color: #394980;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .StudioEventValues .StudioEventValuesBasis {
+   color: #a4a4a4;
+   font-size: .8rem
+ }
+ 
+ .StudioEventValues .StudioEventValuesWarnings {
```

#### 180. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1110-L1113` → after: `L1060-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1060-L1061) · [Before (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1110-L1113)

```diff
-   height: auto;
-   overflow: hidden;
-   position: fixed;
-   z-index: 3998
+   gap: .3rem;
+   margin-top: -.4rem
```

#### 181. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1116-L1118` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1064-L1066) · [Before (L1116-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1116-L1118)

```diff
- .FloatingActions .FloatingAction {
-   align-items: center;
-   color: #fff;
+ .StudioEventValues .StudioEventValuesWarnings .StudioEventValuesWarning {
+   align-items: baseline;
+   color: #fcd373;
```

#### 182. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1120-L1123` → after: `L1068-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1068-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1068-L1069) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1120-L1123)

```diff
-   gap: .5rem;
-   padding: .8rem;
-   transition: background-color .1s, color .1s;
-   width: auto
+   font-size: .85rem;
+   gap: .5rem
```

#### 183. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1126-L1131` → after: `L1072-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1072-L1073) · [Before (L1126-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1126-L1131)

```diff
- @media(hover:hover) {
-   .FloatingActions .FloatingAction:hover {
-     background-color: #3c4b68;
-     color: #ffb914;
-     cursor: pointer
-   }
+ .StudioEventValues .StudioEventValuesWarnings .StudioEventValuesWarning .svg-inline--fa {
+   color: #ffb914
```

#### 184. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1134-L1137` → after: `L1076-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1076-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1076-L1080) · [Before (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1134-L1137)

```diff
- .FloatingActions .FloatingAction.pad-focused {
-   background-color: #3c4b68;
-   color: #ffb914;
-   cursor: pointer
+ .StudioEventValues .StudioEventValuesCharts {
+   grid-gap: .75rem;
+   display: grid;
+   gap: .75rem;
+   grid-template-columns: repeat(3, 1fr)
```

#### 185. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1140-L1144` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1083-L1085) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1140-L1144)

```diff
- @media(hover:none) {
-   .FloatingActions .FloatingAction:active {
-     background-color: #3c4b68;
-     color: #ffb914;
-     cursor: pointer
+ @media(max-width:1280px) {
+   .StudioEventValues .StudioEventValuesCharts {
+     grid-template-columns: repeat(2, 1fr)
```

#### 186. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1148-L1149` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1088-L1090) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1148-L1149)

```diff
- .FloatingActions .FloatingAction .svg-inline--fa {
-   color: #ffb914
+   .StudioEventValues .StudioEventValuesCharts .StudioEventValuesChart:last-child {
+     grid-column: 1/-1
+   }
```

#### 187. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1152-L1155` → after: `L1093-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1093-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1093-L1095) · [Before (L1152-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1152-L1155)

```diff
- @keyframes chatMessageAppear {
-   0% {
-     opacity: 0;
-     transform: translateX(-.25rem)
+ @media(max-width:700px) {
+   .StudioEventValues .StudioEventValuesCharts {
+     grid-template-columns: 1fr
```

#### 188. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1158-L1161` → after: `L1099-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1099-L1101) · [Before (L1158-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1158-L1161)

```diff
-   to {
-     opacity: 1;
-     transform: translateX(0)
-   }
+ .StudioEventValues .StudioEventValuesChart {
+   --studio-chart-height: 13rem;
+   min-width: 0
```

#### 189. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1164-L1166` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1104-L1105) · [Before (L1164-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1164-L1166)

```diff
- .ChatMessages {
-   align-items: flex-start;
-   box-sizing: border-box;
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesCheckbox {
+   align-items: center;
```

#### 190. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1168-L1173` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1107-L1108) · [Before (L1168-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1168-L1173)

```diff
-   flex-direction: column-reverse;
-   font-size: 1rem;
-   gap: .2rem;
-   overflow-y: auto;
-   scroll-behavior: smooth;
-   scrollbar-gutter: stable
+   gap: .35rem;
+   margin-right: auto
```

#### 191. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1176-L1177` → after: `L1111-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1111-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1111-L1115) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1176-L1177)

```diff
- .ChatMessages.NoScrolling {
-   overflow: hidden
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesCheckbox label {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .35rem
```

#### 192. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1180-L1182` → after: `L1118-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1118-L1122) · [Before (L1180-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1180-L1182)

```diff
- .ChatMessages.HideScrollbar::-webkit-scrollbar-track {
-   background-color: transparent;
-   box-shadow: inset 0 0 6px transparent
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter {
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   margin-top: auto
```

#### 193. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1185-L1188` → after: `L1125-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1125-L1126) · [Before (L1185-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1185-L1188)

```diff
- .ChatMessages.HideScrollbar::-webkit-scrollbar {
-   background-color: transparent;
-   max-width: 12px;
-   width: 1.5vmin
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter .StudioEventValuesSwatchLine {
+   background-color: currentColor
```

#### 194. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1191-L1193` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1129-L1131) · [Before (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1191-L1193)

```diff
- .ChatMessages.HideScrollbar::-webkit-scrollbar-thumb {
-   background-color: transparent;
-   box-shadow: inset 0 0 6px transparent
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter .StudioEventValuesChartNote {
+   color: #a4a4a4;
+   font-style: italic
```

#### 195. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1196-L1204` → after: `L1134-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1134-L1137) · [Before (L1196-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1196-L1204)

```diff
- @media(hover:hover) {
-   .ChatMessages.HideScrollbar:not(.NoScrolling):hover::-webkit-scrollbar-track {
-     box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
-   }
- 
-   .ChatMessages.HideScrollbar:not(.NoScrolling):hover::-webkit-scrollbar-thumb {
-     background-color: hsla(0, 0%, 95%, .3);
-     box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
-   }
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesReading {
+   color: #f2f2f2;
+   font-size: .85rem;
+   line-height: 1.35
```

#### 196. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1207-L1208` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1140-L1141) · [Before (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1207-L1208)

```diff
- .ChatMessages.HideScrollbar:not(.NoScrolling).pad-focused::-webkit-scrollbar-track {
-   box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
+ .StudioHeatmap {
+   --studio-chart-height: 34rem
```

#### 197. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1211-L1213` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1144-L1145) · [Before (L1211-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1211-L1213)

```diff
- .ChatMessages.HideScrollbar:not(.NoScrolling).pad-focused::-webkit-scrollbar-thumb {
-   background-color: hsla(0, 0%, 95%, .3);
-   box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
+ .StudioHeatmap.StudioStatsChart {
+   gap: .5rem
```

#### 198. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1216-L1223` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1148-L1149) · [Before (L1216-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1216-L1223)

```diff
- .ChatMessages .MessageWrapper {
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: chatMessageAppear;
-   contain: layout;
-   padding: .2rem .4rem;
-   position: relative
+ .StudioHeatmap.StudioHeatmapShowingOverview .StudioStatsChartCanvas {
+   height: auto
```

#### 199. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1226-L1227` → after: `L1152-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1152-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1152-L1156) · [Before (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1226-L1227)

```diff
- .ChatMessages .MessageWrapper.Still {
-   animation: none
+ .StudioHeatmap .StudioHeatmapChip {
+   flex-shrink: 0;
+   font-size: .75rem;
+   gap: .4em;
+   white-space: nowrap
```

#### 200. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1230-L1231` → after: `L1159-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1159-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1159-L1162) · [Before (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1230-L1231)

```diff
- .ChatMessages .MessageWrapper {
-   border-radius: 0
+ .StudioHeatmap .StudioHeatmapChip .StudioHeatmapChipName {
+   max-width: 14rem;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 201. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1234-L1236` → after: `L1165-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1165-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1165-L1168) · [Before (L1234-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1234-L1236)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper {
-   cursor: pointer;
-   transition: background-color .2s
+ .StudioHeatmap .StudioHeatmapChipCount {
+   font-feature-settings: "tnum";
+   font-variant-numeric: tabular-nums;
+   opacity: .7
```

#### 202. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1239-L1240` → after: `L1171-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1171-L1175) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1239-L1240)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)) {
-   background-color: rgba(34, 40, 59, .6)
+ .StudioHeatmap .StudioHeatmapLayerBar {
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   width: 100%
```

#### 203. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1243-L1246` → after: `L1178-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1178-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1178-L1183) · [Before (L1243-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1243-L1246)

```diff
- @media(hover:hover) {
-   .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):hover {
-     background-color: rgba(34, 40, 59, .7)
-   }
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerTitle {
+   align-items: center;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   min-height: 1.5rem
```

#### 204. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1249-L1250` → after: `L1186-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1186-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1186-L1191) · [Before (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1249-L1250)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)).pad-focused {
-   background-color: rgba(34, 40, 59, .7)
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerTitle .StudioHeatmapClear {
+   border-width: 1px;
+   box-sizing: border-box;
+   font-size: .72rem;
+   min-height: 1.5rem;
+   padding: 0 .55em
```

#### 205. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1253-L1256` → after: `L1194-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1194-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1194-L1198) · [Before (L1253-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1253-L1256)

```diff
- @media(hover:none) {
-   .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):active {
-     background-color: rgba(34, 40, 59, .7)
-   }
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapTypeChips {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .35rem
```

#### 206. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1259-L1260` → after: `L1201-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1201-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1201-L1204) · [Before (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1259-L1260)

```diff
- .ChatMessages .MessageWrapper:not(.ChatMsgSelectWrapper) {
-   background-color: rgba(49, 12, 0, .5)
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore {
+   align-self: stretch;
+   display: flex;
+   position: relative
```

#### 207. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1263-L1266` → after: `L1207-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1207-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1207-L1211) · [Before (L1263-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1263-L1266)

```diff
- .ChatMessages .MessageWrapper .ChatMessageBackground {
-   font-size: .7rem;
-   inset: 0;
-   opacity: .6;
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore:after {
+   border-color: #f2f2f2 transparent transparent;
+   border-style: solid;
+   border-width: 5px 5px 0;
+   content: "";
```

#### 208. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1269-L1270` → after: `L1214-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1214-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1214-L1216) · [Before (L1269-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1269-L1270)

```diff
-   transform: perspective(1px);
-   z-index: 0
+   right: .7em;
+   top: 50%;
+   transform: translateY(-50%)
```

#### 209. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1273-L1279` → after: `L1219-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1219-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1219-L1230) · [Before (L1273-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1273-L1279)

```diff
- .ChatMessages .MessageWrapper .ChatMessageBackground:after {
-   background-color: rgba(0, 0, 0, .5);
-   border-radius: inherit;
-   content: "";
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore .StudioHeatmapMoreSelect {
+   appearance: none;
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #fff;
+   cursor: pointer;
+   font-family: inherit;
+   font-size: .75rem;
+   height: 100%;
+   padding: 0 2.2em 0 .6rem
```

#### 210. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1282-L1286` → after: `L1233-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1233-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1233-L1235) · [Before (L1282-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1282-L1286)

```diff
- .ChatMessages .MessageWrapper .TextFromServer {
-   line-height: 0;
-   pointer-events: none;
-   position: relative;
-   z-index: 1
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore .StudioHeatmapMoreSelect:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: 2px
```

#### 211. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1289-L1290` → after: `L1238-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1238-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1238-L1240) · [Before (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1289-L1290)

```diff
- .ChatMessages .MessageWrapper .TextFromServer>:not(.TextFromServer) {
-   line-height: normal
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore .StudioHeatmapMoreSelect option {
+   background-color: #3c4b68;
+   color: #fff
```

#### 212. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1293-L1297` → after: `L1243-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1243-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1243-L1246) · [Before (L1293-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1293-L1297)

```diff
- .ChatMessages.ChatEffectPrewarm {
-   opacity: .004;
-   overflow: hidden;
-   pointer-events: none;
-   z-index: 19
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine {
+   align-items: center;
+   display: flex;
+   min-height: 1.5rem
```

#### 213. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1300-L1301` → after: `L1249-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1249-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1249-L1254) · [Before (L1300-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1300-L1301)

```diff
- .ChatMessages.ChatEffectPrewarm * {
-   pointer-events: none
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .25rem;
+   min-width: 0
```

#### 214. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1304-L1308` → after: `L1257-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1257-L1260) · [Before (L1304-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1304-L1308)

```diff
- .ChatMessages.ChatEffectPrewarm {
-   align-content: flex-start;
-   flex-flow: row wrap;
-   inset: 0;
-   position: fixed
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapValueChipsType {
+   color: #cfcfcf;
+   font-size: .72rem;
+   margin-right: .15rem
```

#### 215. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1311-L1312` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1263-L1264) · [Before (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1311-L1312)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper {
-   color: #fff
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapValueChipsType:after {
+   content: ":"
```

#### 216. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1315-L1316` → after: `L1267-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1267-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1267-L1276) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1315-L1316)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper {
-   background-color: #22283b
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip {
+   border-width: 1px;
+   box-sizing: border-box;
+   font-size: .72rem;
+   min-height: 1.5rem;
+   padding: 0 .55em
+ }
+ 
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip .StudioHeatmapChipCount {
+   opacity: .85
```

#### 217. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1319-L1320` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1279-L1280) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1319-L1320)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)) {
-   background-color: rgba(34, 40, 59, .85)
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip:not(.ActiveSecondaryButton) {
+   border-color: hsla(0, 0%, 81%, .5)
```

#### 218. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1324-L1325` → after: `L1284-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1284-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1284-L1285) · [Before (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1324-L1325)

```diff
-   .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):hover {
-     background-color: #22283b
+   .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip:not(.ActiveSecondaryButton):hover {
+     border-color: #b6830e
```

#### 219. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1329-L1330` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1289-L1290) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1329-L1330)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)).pad-focused {
-   background-color: #22283b
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip:not(.ActiveSecondaryButton).pad-focused {
+   border-color: #b6830e
```

#### 220. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1334-L1335` → after: `L1294-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1294-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1294-L1295) · [Before (L1334-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1334-L1335)

```diff
-   .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):active {
-     background-color: #22283b
+   .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapChip:not(.ActiveSecondaryButton):active {
+     border-color: #b6830e
```

#### 221. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1339-L1352` → after: `L1299-L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1299-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1299-L1301) · [Before (L1339-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1339-L1352)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper:not(.ChatMsgSelectWrapper) {
-   background-color: rgba(49, 12, 0, .85)
- }
- 
- .QuickChat {
-   --quick-chat-flip: clamp(0, (var(--hud-chat-dx, 0) - 0.50005) * 100000, 1);
-   left: calc((1 - var(--quick-chat-flip))*100%);
-   position: absolute;
-   top: 0;
-   translate: calc(var(--quick-chat-flip)*-100%) 0
- }
- 
- .HudMove-quickChat .QuickChat {
-   translate: calc(var(--quick-chat-flip)*-100% + var(--hud-quickChat-dx, 0)*100vw) calc(var(--hud-quickChat-dy, 0)*var(--hud-viewport-height))
+ .StudioHeatmap .StudioHeatmapPeriod {
+   color: #cfcfcf;
+   white-space: nowrap
```

#### 222. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1355-L1356` → after: `L1304-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1304-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1304-L1309) · [Before (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1355-L1356)

```diff
- .HudHide-quickChat .QuickChat {
-   display: none
+ .StudioHeatmap .StudioHeatmapOverview {
+   grid-gap: 12px;
+   display: grid;
+   gap: 12px;
+   grid-template-columns: repeat(4, minmax(0, 1fr));
+   width: 100%
```

#### 223. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1359` → after: `L1312-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1312-L1314) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1359)

```diff
- .QuickChat .QuickChatIconWrapper {
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile {
+   container-type: inline-size;
+   align-items: stretch;
```

#### 224. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1365-L1369` → after: `L1319-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1319-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1319-L1322) · [Before (L1365-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1365-L1369)

```diff
-   display: block;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
+   display: flex;
+   flex-direction: column;
+   min-height: 0;
+   min-width: 0;
```

#### 225. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1371-L1375` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1324) · [Before (L1371-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1371-L1375)

```diff
-   pointer-events: auto;
-   position: relative;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+   text-align: left
```

#### 226. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1378-L1382` → after: `L1327-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1327-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1327-L1329) · [Before (L1378-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1378-L1382)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .QuickChat .QuickChatIconWrapper:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
+ @media(hover:hover) {
+   .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile:hover .StudioHeatmapTileLabel {
+     text-decoration: underline
```

#### 227. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1386-L1388` → after: `L1333-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1333-L1334) · [Before (L1386-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1386-L1388)

```diff
- .QuickChat .QuickChatIconWrapper .QuickChatIcon {
-   font-size: max(min(24px, 2rem), 2rem*var(--hud-quickChat-scale, 1));
-   padding: .5rem .8rem
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile.pad-focused .StudioHeatmapTileLabel {
+   text-decoration: underline
```

#### 228. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1391-L1392` → after: `L1337-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1337-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1337-L1340) · [Before (L1391-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1391-L1392)

```diff
- .QuickChat .QuickChatIconWrapper.Open {
-   color: #ffb914
+ @media(hover:none) {
+   .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile:active .StudioHeatmapTileLabel {
+     text-decoration: underline
+   }
```

#### 229. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1395-L1408` → after: `L1343-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1343-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1343-L1352) · [Before (L1395-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1395-L1408)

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
-   position: absolute;
-   top: calc(100% + .25rem);
-   width: max-content
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile .StudioHeatmapTileName {
+   align-items: center;
+   display: flex;
+   flex-shrink: 0;
+   font-size: .85rem;
+   font-weight: 700;
+   gap: .5rem;
+   height: 22px;
+   justify-content: space-between;
+   white-space: nowrap
```

#### 230. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1411-L1413` → after: `L1355-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1355-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1355-L1358) · [Before (L1411-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1411-L1413)

```diff
- .QuickChat .QuickChatMenu.Above {
-   bottom: calc(100% + .25rem);
-   top: auto
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile .StudioHeatmapTileName .StudioHeatmapTileLabel {
+   max-width: 100%;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 231. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1416-L1419` → after: `L1361-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1361-L1363) · [Before (L1416-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1416-L1419)

```diff
- .QuickChat .QuickChatPhrase {
-   background: none;
-   background-color: #3c4b68;
-   border: none;
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile .StudioHeatmapTileMap {
+   aspect-ratio: 1;
+   border: 1px solid #0f0f0f;
```

#### 232. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1421-L1447` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1365) · [Before (L1421-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1421-L1447)

```diff
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
-   cursor: pointer;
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
- ... (11 more removed lines; see GitHub link above)
+   position: relative
```

#### 233. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1450-L1451` → after: `L1368-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1368-L1369) · [Before (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1450-L1451)

```diff
- .QuickChat .QuickChatPhrase.Waiting {
-   color: #cfcfcf
+ .StudioHeatmap .StudioStatsChartCanvas {
+   position: relative
```

#### 234. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1454-L1456` → after: `L1372-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1372-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1372-L1382) · [Before (L1454-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1454-L1456)

```diff
- .RetentionFeaturesWrapper {
-   position: relative;
-   z-index: 6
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

#### 235. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1459-L1460` → after: `L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1385) · [Before (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1459-L1460)

```diff
- .TopScreenCurrencies {
-   color: #fff;
+ .StudioHeatmap .StudioHeatmapExpanded {
```

#### 236. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1462-L1467` → after: `L1387-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1387-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1387-L1390) · [Before (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1462-L1467)

```diff
-   flex-direction: row;
-   font-size: 3vmin;
-   height: -moz-fit-content;
-   height: fit-content;
-   width: -moz-fit-content;
-   width: fit-content
+   flex-direction: column;
+   gap: .4rem;
+   height: 100%;
+   width: 100%
```

#### 237. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1470-L1476` → after: `L1393-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1393-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1393-L1395) · [Before (L1470-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1470-L1476)

```diff
- .TopScreenCurrencyDiv {
-   background-color: #394980;
-   border-radius: 0;
-   display: flex;
-   justify-content: center;
-   margin: 3vmin 1.5vmin 1.5vmin;
-   padding: 1.5vmin
+ .StudioHeatmap .StudioHeatmapExpanded.StudioHeatmapExpandedFullscreen {
+   background-color: #3c4b68;
+   padding: 1rem
```

#### 238. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1479-L1480` → after: `L1398-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1398-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1398-L1405) · [Before (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1479-L1480)

```diff
- .TopScreenCurrencyDiv .svg-inline--fa {
-   vertical-align: sub
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader {
+   grid-gap: .75rem;
+   align-items: center;
+   display: grid;
+   flex-shrink: 0;
+   font-size: .8rem;
+   gap: .75rem;
+   grid-template-columns: 1fr auto 1fr
```

#### 239. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1483-L1484` → after: `L1408-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1408-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1408-L1409) · [Before (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1483-L1484)

```diff
- .UiCurrencyAmount {
-   margin-left: 1vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader>:first-child {
+   justify-self: start
```

#### 240. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1487` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1412) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1487)

```diff
- .VerticalMenuScreenDiv {
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader .StudioHeatmapExpandedName {
```

#### 241. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1491-L1496` → after: `L1415-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1415-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1415-L1417) · [Before (L1491-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1491-L1496)

```diff
-   flex-direction: column;
-   height: 75vh;
-   isolation: isolate;
-   justify-content: center;
-   position: fixed;
-   top: max(var(--notchTop), 0px)
+   font-size: 1rem;
+   font-weight: 700;
+   gap: .4rem
```

#### 242. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1499-L1507` → after: `L1420-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1420-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1420-L1423) · [Before (L1499-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1499-L1507)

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
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader .StudioHeatmapExpandedViews {
+   display: flex;
+   gap: .25rem;
+   justify-self: end
```

#### 243. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1510-L1516` → after: `L1426-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1426-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1426-L1429) · [Before (L1510-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1510-L1516)

```diff
- .MenuHeader {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .5);
-   display: flex;
-   flex-direction: row;
-   font-size: 3vmin;
-   justify-content: center
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap {
+   flex: 1 1;
+   min-height: 0;
+   position: relative
```

#### 244. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1519-L1524` → after: `L1432-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1432-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1432-L1439) · [Before (L1519-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1519-L1524)

```diff
- .MenuHeaderCategory {
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   margin: 1.5vmin;
-   padding: .8vmin 1.5vmin;
-   text-shadow: 1px 1px 1px #000
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey {
+   background-color: rgba(0, 0, 0, .6);
+   bottom: .5rem;
+   font-size: .75rem;
+   left: .5rem;
+   padding: .3rem .5rem;
+   pointer-events: none;
+   position: absolute
```

#### 245. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1527-L1528` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1442) · [Before (L1527-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1527-L1528)

```diff
- .MenuCategoryContainer {
-   border-radius: 0;
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapFadeSlider {
```

#### 246. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1531` → after: `L1445-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1445-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1445-L1448) · [Before (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1531)

```diff
-   margin: 1.5vmin
+   font-size: .7rem;
+   gap: .1rem;
+   margin-top: .3rem;
+   pointer-events: auto
```

#### 247. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1534-L1535` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1451-L1452) · [Before (L1534-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1534-L1535)

```diff
- .UnselectedHeaderCat {
-   background-color: #394980;
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapFadeSlider input {
+   accent-color: #ffb914;
```

#### 248. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1537` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1454-L1455) · [Before (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1537)

```diff
-   transition: transform .2s
+   margin: 0;
+   width: 10rem
```

#### 249. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1540-L1543` → after: `L1458-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1458-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1458-L1465) · [Before (L1540-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1540-L1543)

```diff
- @media(hover:hover) {
-   .UnselectedHeaderCat:hover {
-     transform: scale(1.1)
-   }
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapPerPositionToggle {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   font-size: .7rem;
+   gap: .35rem;
+   margin-top: .7rem;
+   pointer-events: auto
```

#### 250. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1546-L1547` → after: `L1468-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1468-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1468-L1471) · [Before (L1546-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1546-L1547)

```diff
- .UnselectedHeaderCat.pad-focused {
-   transform: scale(1.1)
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapPerPositionToggle input {
+   accent-color: #ffb914;
+   cursor: pointer;
+   margin: 0
```

#### 251. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1550-L1553` → after: `L1474-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1474-L1476) · [Before (L1550-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1550-L1553)

```diff
- @media(hover:none) {
-   .UnselectedHeaderCat:active {
-     transform: scale(1.1)
-   }
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapMapReadout {
+   bottom: auto;
+   top: calc(18px + .5rem)
```

#### 252. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1556-L1559` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1479-L1480) · [Before (L1556-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1556-L1559)

```diff
- .SelectedHeaderCat {
-   background-color: #394980;
-   color: #ffb914;
-   transform: scale(1.1)
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmap3D .StudioHeatmapMapReadout {
+   top: 2.5rem
```

#### 253. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1562-L1564` → after: `L1483-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1483-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1483-L1486) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1562-L1564)

```diff
- .BottomScreenMenuWrapper {
-   bottom: var(--notchBottom);
-   box-sizing: border-box;
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline {
+   --time-axis-top: 0.5rem;
+   --time-axis-height: 2rem;
+   align-items: center;
```

#### 254. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1566-L1570` → after: `L1488-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1488-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1488-L1491) · [Before (L1566-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1566-L1570)

```diff
-   flex-wrap: wrap-reverse;
-   justify-content: flex-end;
-   padding-right: max(var(--notchRight), 0px);
-   position: fixed;
-   width: 100vw
+   flex-shrink: 0;
+   font-size: .8rem;
+   gap: .75rem;
+   min-height: var(--time-axis-height)
```

#### 255. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1573-L1578` → after: `L1494-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1494-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1494-L1495) · [Before (L1573-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1573-L1578)

```diff
- .MenuBannerDiv {
-   height: -moz-fit-content;
-   height: fit-content;
-   margin: auto;
-   min-height: 4rem;
-   z-index: 1
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedPlay {
+   flex-shrink: 0
```

#### 256. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1581-L1585` → after: `L1498-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1498-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1498-L1503) · [Before (L1581-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1581-L1585)

```diff
- .DiscordMenuDivDiv {
-   align-self: flex-end;
-   justify-self: flex-end;
-   margin-top: auto;
-   padding: 1vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedTime {
+   display: flex;
+   flex: 0 0 6.5rem;
+   flex-direction: column;
+   text-align: right;
+   white-space: nowrap
```

#### 257. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1588-L1589` → after: `L1506-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1506-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1506-L1508) · [Before (L1588-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1588-L1589)

```diff
- .DiscordMenuDiv {
-   position: relative
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedTime .StudioHeatmapExpandedTimeCount {
+   color: #cfcfcf;
+   font-size: .7rem
```

#### 258. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1592-L1594` → after: `L1511-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1511-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1511-L1514) · [Before (L1592-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1592-L1594)

```diff
- .DiscordButton {
-   color: #fff;
-   font-size: 3rem
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedTimelineStatus {
+   color: #cfcfcf;
+   flex-shrink: 0;
+   white-space: nowrap
```

#### 259. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1597-L1604` → after: `L1517-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1517-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1517-L1525) · [Before (L1597-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1597-L1604)

```diff
- .Task {
-   background-color: #394980;
-   border-radius: 0;
-   display: flex;
-   flex-direction: row;
-   justify-content: space-between;
-   margin-bottom: 1.5vmin;
-   padding: .7vmin 1.5vmin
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

#### 260. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1607-L1608` → after: `L1528-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1528-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1528-L1530) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1607-L1608)

```diff
- .Task:last-of-type {
-   margin-bottom: 0
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack {
+   height: 100%;
+   position: relative
```

#### 261. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1611-L1612` → after: `L1533-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1533-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1533-L1539) · [Before (L1611-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1611-L1612)

```diff
- .Task+.Task {
-   margin-top: 0
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLine {
+   background-color: #838383;
+   height: 2px;
+   left: 0;
+   position: absolute;
+   right: 0;
+   top: calc(var(--time-axis-top) - 1px)
```

#### 262. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1615-L1617` → after: `L1542-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1542-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1542-L1547) · [Before (L1615-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1615-L1617)

```diff
- .TaskDescDiv {
-   margin-right: .8vmin;
-   width: 60%
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPicked {
+   background-color: #ffb914;
+   height: 4px;
+   min-width: 2px;
+   position: absolute;
+   top: calc(var(--time-axis-top) - 2px)
```

#### 263. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1620-L1623` → after: `L1550-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1550-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1550-L1556) · [Before (L1620-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1620-L1623)

```diff
- .TaskDescDiv,
- .TaskProgress {
-   align-items: center;
-   display: flex
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLabel {
+   color: #cfcfcf;
+   font-size: .7rem;
+   position: absolute;
+   top: calc(var(--time-axis-top) + .5rem);
+   transform: translateX(-50%);
+   white-space: nowrap
```

#### 264. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1626-L1631` → after: `L1559-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1559-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1559-L1566) · [Before (L1626-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1626-L1631)

```diff
- .TaskProgress {
-   background-color: #1a1f2e;
-   border-radius: 0;
-   justify-content: center;
-   position: relative;
-   width: 40%
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLabel:before {
+   background-color: #838383;
+   content: "";
+   height: .35rem;
+   left: 50%;
+   position: absolute;
+   top: -.45rem;
+   width: 1px
```

#### 265. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1634` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1569) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1634)

```diff
- .TaskProgressForeground {
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPoint {
```

#### 266. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1636-L1639` → after: `L1571-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1571-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1571-L1574) · [Before (L1636-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1636-L1639)

```diff
-   border-radius: 0;
-   height: 90%;
-   left: 1%;
-   min-width: 3vmin;
+   border: 2px solid #22283b;
+   border-radius: 50%;
+   box-sizing: border-box;
+   height: 12px;
```

#### 267. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1641-L1642` → after: `L1576-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1576-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1576-L1578) · [Before (L1641-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1641-L1642)

```diff
-   top: 5%;
-   transition: width .5s
+   top: calc(var(--time-axis-top) - 6px);
+   transform: translateX(-50%);
+   width: 12px
```

#### 268. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1645-L1649` → after: `L1581-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1581-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1581-L1583) · [Before (L1645-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1645-L1649)

```diff
- .TaskProgressText {
-   color: #fff;
-   margin: auto;
-   text-shadow: -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0f, 1px -1px 0 #0f0f0f, 1px 0 0 #0f0f0f, 1px 1px 0 #0f0f0f;
-   z-index: 1
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPoint.StudioHeatmapTimeAxisPointIdle {
+   background-color: #22283b;
+   border-color: #ffb914
```

#### 269. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1652-L1654` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1586-L1587) · [Before (L1652-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1652-L1654)

```diff
- .TaskProgressText .svg-inline--fa,
- .TaskProgressText.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPoint:focus-visible {
+   outline: 2px solid #fff
```

#### 270. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1657-L1662` → after: `L1590-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1590-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1590-L1595) · [Before (L1657-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1657-L1662)

```diff
- .TaskProgressText .svg-inline--fa path:only-of-type,
- .TaskProgressText.svg-inline--fa path:only-of-type {
-   stroke: #0f0f0f;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StudioHeatmap .StudioHeatmapLegend {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .75rem;
+   gap: .5rem
```

#### 271. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1665-L1666` → after: `L1598-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1598-L1599) · [Before (L1665-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1665-L1666)

```diff
- .TaskProgressText {
-   font-size: 2.3vmin
+ .StudioHeatmap .StudioHeatmapLegend .StudioHeatmapLegendInfo {
+   margin-left: auto
```

#### 272. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1669-L1672` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1602) · [Before (L1669-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1669-L1672)

```diff
- .ClaimRewardButton {
-   align-items: center;
-   border-radius: 0;
-   box-sizing: border-box;
+ .StudioHeatmap .StudioHeatmapLegendKey {
```

#### 273. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1674-L1676` → after: `L1604-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1604-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1604-L1606) · [Before (L1674-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1674-L1676)

```diff
-   font-size: 1.5vmin;
-   justify-content: center;
-   width: 40%
+   flex-direction: column;
+   gap: .1rem;
+   min-width: 10rem
```

#### 274. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1679-L1687` → after: `L1609-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1609-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1609-L1612) · [Before (L1679-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1679-L1687)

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
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTitle {
+   font-size: .7rem;
+   font-weight: 700;
+   white-space: nowrap
```

#### 275. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1690-L1697` → after: `L1615-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1615-L1616) · [Before (L1690-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1690-L1697)

```diff
- .Chest {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: auto;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   width: 20%
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendGradient {
+   height: .5rem
```

#### 276. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1700-L1702` → after: `L1619-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1619-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1619-L1625) · [Before (L1700-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1700-L1702)

```diff
- .Chest,
- .Rewards {
-   left: 50%;
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTicks {
+   font-size: .7rem;
+   height: 1.3em;
+   position: relative
+ }
+ 
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTicks>span {
```

#### 277. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1704-L1705` → after: `L1627-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1627-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1627-L1628) · [Before (L1704-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1704-L1705)

```diff
-   top: 50%;
-   transform: translate(-50%, -50%)
+   top: 0;
+   white-space: nowrap
```

#### 278. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1708-L1712` → after: `L1631-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1631-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1631-L1632) · [Before (L1708-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1708-L1712)

```diff
- .Rewards {
-   display: flex;
-   flex-direction: row;
-   -webkit-user-select: none;
-   user-select: none
+ .StudioHeatmap .StudioHeatmapLegendKey.StudioHeatmapPlayersKey {
+   min-width: 7rem
```

#### 279. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1715-L1721` → after: `L1635-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1635-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1635-L1636) · [Before (L1715-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1715-L1721)

```diff
- .Reward {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 3vw;
-   justify-content: center;
-   padding: 1vw
+ .StudioHeatmap .StudioHeatmapLegendKey.StudioHeatmapPlayersKey .StudioHeatmapLegendGradient {
+   border: 1px solid hsla(0, 0%, 100%, .5)
```

#### 280. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1724-L1729` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1639-L1640) · [Before (L1724-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1724-L1729)

```diff
- .ChestsLeft {
-   font-size: 3vw;
-   left: 50%;
-   position: absolute;
-   top: 75%;
-   transform: translate(-50%, -50%)
+ .StudioHeatmap .StudioHeatmapExpandedKey .StudioHeatmapPlayersKey {
+   margin-top: .3rem
```

#### 281. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1732-L1734` → after: `L1643-L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1643-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1643-L1648) · [Before (L1732-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1732-L1734)

```diff
- .RewardIcon {
-   animation: rewardJump .35s ease-out 2 alternate both;
-   position: relative
+ .StudioHeatmapMap {
+   --heatmap-axis-band: rgba(0, 0, 0, .35);
+   height: 100%;
+   overflow: hidden;
+   position: relative;
+   width: 100%
```

#### 282. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1737-L1739` → after: `L1651-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1651-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1651-L1657) · [Before (L1737-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1737-L1739)

```diff
- .RewardAmountText {
-   margin-left: 1.5vw;
-   text-shadow: 0 0 2px #000
+ .StudioHeatmapMap .StudioHeatmapMapCanvas {
+   display: block;
+   left: 0;
+   position: absolute;
+   top: 0;
+   -webkit-user-select: none;
+   user-select: none
```

#### 283. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1742-L1745` → after: `L1660-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1660-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1660-L1663) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1742-L1745)

```diff
- @keyframes rewardJump {
-   0% {
-     top: 0
-   }
+ .StudioHeatmapMap .StudioHeatmapMapCanvas.StudioHeatmapMapCanvasPannable {
+   cursor: grab;
+   touch-action: none
+ }
```

#### 284. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1747-L1749` → after: `L1665-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1665-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1665-L1666) · [Before (L1747-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1747-L1749)

```diff
-   to {
-     top: -300%
-   }
+ .StudioHeatmapMap .StudioHeatmapMapCanvas.StudioHeatmapMapCanvasDragging {
+   cursor: grabbing
```

#### 285. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1752-L1754` → after: `L1669-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1669-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1669-L1675) · [Before (L1752-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1752-L1754)

```diff
- .OpenStar {
-   color: #dbc16e;
-   margin-left: 50vw;
+ .StudioHeatmapMap .StudioHeatmapMapReadout {
+   background-color: rgba(0, 0, 0, .6);
+   bottom: .5rem;
+   font-size: .75rem;
+   left: .5rem;
+   padding: .25rem .5rem;
+   pointer-events: none;
```

#### 286. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1756-L1757` → after: `L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1677) · [Before (L1756-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1756-L1757)

```diff
-   transform: translate(-50%, -50%);
-   transition: bottom .7s ease-out, left .7s ease-out, opacity .65s ease-in 50ms
+   white-space: nowrap
```

#### 287. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1760` → after: `L1680-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1680-L1682) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1760)

```diff
- .LeaderboardSelectors {
+ .StudioHeatmapMap .StudioHeatmapMapControls {
+   align-items: center;
+   bottom: .5rem;
```

#### 288. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1762-L1764` → after: `L1684-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1684-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1684-L1686) · [Before (L1762-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1762-L1764)

```diff
-   flex-direction: row;
-   font-size: 3vmin;
-   margin: 1.5vmin 1.5vmin 0
+   gap: .25rem;
+   position: absolute;
+   right: .5rem
```

#### 289. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1767-L1768` → after: `L1689-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1689-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1689-L1692) · [Before (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1767-L1768)

```diff
- .LeaderboardSelect {
-   font-size: 2vmin
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton {
+   background-color: rgba(26, 31, 46, .9);
+   border-color: hsla(0, 0%, 100%, .35);
+   color: #fff
```

#### 290. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1771-L1772` → after: `L1695-L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1695-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1695-L1698) · [Before (L1771-L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1771-L1772)

```diff
- .LeaderboardSelect+.LeaderboardSelect {
-   margin-left: 1.5vmin
+ @media(hover:hover) {
+   .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton:hover {
+     border-color: #b6830e
+   }
```

#### 291. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1775-L1780` → after: `L1701-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1701-L1702) · [Before (L1775-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1775-L1780)

```diff
- .SeeTopText {
-   font-size: 2vmin;
-   height: -moz-fit-content;
-   height: fit-content;
-   margin-left: auto;
-   margin-right: 2vmin
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton.pad-focused {
+   border-color: #b6830e
```

#### 292. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1783-L1786` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1705-L1707) · [Before (L1783-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1783-L1786)

```diff
- @media(hover:hover) {
-   .SeeTopText:hover {
-     cursor: pointer;
-     text-decoration: underline
+ @media(hover:none) {
+   .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton:active {
+     border-color: #b6830e
```

#### 293. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1790-L1792` → after: `L1711-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1711-L1712) · [Before (L1790-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1790-L1792)

```diff
- .SeeTopText.pad-focused {
-   cursor: pointer;
-   text-decoration: underline
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton.ActiveSecondaryButton {
+   border-color: #ffb914
```

#### 294. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1795-L1799` → after: `L1715-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1715-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1715-L1719) · [Before (L1795-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1795-L1799)

```diff
- @media(hover:none) {
-   .SeeTopText:active {
-     cursor: pointer;
-     text-decoration: underline
-   }
+ .StudioHeatmapMap .StudioHeatmapMapControls .StudioHeatmapSchematicStatus {
+   background-color: rgba(0, 0, 0, .6);
+   font-size: .75rem;
+   padding: .25rem .5rem;
+   white-space: nowrap
```

#### 295. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1802-L1806` → after: `L1722-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1722-L1724) · [Before (L1802-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1802-L1806)

```diff
- .LBLoginDiv {
-   font-size: 3vmin;
-   margin: auto;
-   padding: 4vmin;
-   text-align: center
+ .StudioAiAskOverride {
+   flex: 0 1 22rem;
+   min-width: 0
```

#### 296. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1809-L1811` → after: `L1727-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1727-L1728) · [Before (L1809-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1809-L1811)

```diff
- .LBLoginInfo {
-   padding-bottom: 3vmin;
-   z-index: 5
+ .StudioAiAskOverride .Dropdown-root {
+   width: 100%
```

#### 297. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1814-L1821` → after: `L1731-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1731-L1732) · [Before (L1814-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1814-L1821)

```diff
- .LBTableWrapper {
-   background-color: #303a59;
-   border-radius: 0;
-   margin: 2vmin 2% 2%;
-   max-height: 41vmin;
-   overflow-y: auto;
-   position: relative;
-   width: 96%
+ .StudioAiAskOverride .Dropdown-control {
+   padding-right: 2.5em
```

#### 298. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1824-L1830` → after: `L1735-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1735-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1735-L1738) · [Before (L1824-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1824-L1830)

```diff
- .LBTable {
-   border-collapse: collapse;
-   font-size: 2.7vmin;
-   position: relative;
-   text-align: left;
-   width: 100%;
-   z-index: 1
+ .StudioAiAskOverride .Dropdown-placeholder {
+   overflow: hidden;
+   text-overflow: ellipsis;
+   width: auto
```

#### 299. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1833-L1834` → after: `L1741-L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1741-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1741-L1750) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1833-L1834)

```diff
- .LBTableTHead {
-   background-color: #394980
+ .StudioAiAnswerText {
+   font-size: 1.1rem;
+   line-height: 1.5;
+   user-select: text;
+   -webkit-user-select: text
+ }
+ 
+ .StudioAiAnswerText h3,
+ .StudioAiAnswerText h4 {
+   margin: 1rem 0 .25rem
```

#### 300. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1837-L1838` → after: `L1753-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1753-L1754) · [Before (L1837-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1837-L1838)

```diff
- .LBTableTH {
-   padding: 1vmin 1vmin 1vmin 2vmin
+ .StudioAiAnswerText h3 {
+   font-size: 1.4rem
```

#### 301. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1841-L1842` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1757-L1758) · [Before (L1841-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1841-L1842)

```diff
- .LBTableTD {
-   padding: .5vmin .5vmin .5vmin 2vmin
+ .StudioAiAnswerText h4 {
+   font-size: 1.2rem
```

#### 302. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1845-L1846` → after: `L1761-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1761-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1761-L1764) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1845-L1846)

```diff
- .LBTableTR+.LBTableTR {
-   border-top: 1px solid #0f0f0f
+ .StudioAiAnswerText ol,
+ .StudioAiAnswerText p,
+ .StudioAiAnswerText ul {
+   margin: .4rem 0
```

#### 303. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1849-L1850` → after: `L1767-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1767-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1767-L1769) · [Before (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1849-L1850)

```diff
- .LBTableTRYou {
-   background-color: #2671d7
+ .StudioAiAnswerText ol,
+ .StudioAiAnswerText ul {
+   padding-left: 1.5rem
```

#### 304. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1853-L1854` → after: `L1772-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1772-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1772-L1775) · [Before (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1853-L1854)

```diff
- .LBTablePlaceTH {
-   width: 10%
+ .StudioAiAnswerText code {
+   background-color: #303a59;
+   overflow-wrap: anywhere;
+   padding: 0 .2rem
```

#### 305. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1857-L1858` → after: `L1778-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1778-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1778-L1779) · [Before (L1857-L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1857-L1858)

```diff
- .LBTablePlayerTH {
-   width: 50%
+ .StudioAiAnswerText table {
+   border-collapse: collapse
```

#### 306. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1861-L1862` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1782-L1785) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1861-L1862)

```diff
- .LBTableValueTH {
-   width: 40%
+ .StudioAiAnswerText table td,
+ .StudioAiAnswerText table th {
+   border: 1px solid #303a59;
+   padding: .2rem .5rem
```

#### 307. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1865-L1866` → after: `L1788-L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1788-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1788-L1794) · [Before (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1865-L1866)

```diff
- .LoaderContainer {
-   align-items: center;
+ .StudioAiAnswerSummary p {
+   font-weight: 700;
+   margin-top: 0
+ }
+ 
+ .StudioAiAnswerText p.StudioAiKidGoingWell {
+   align-items: baseline;
```

#### 308. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1868-L1870` → after: `L1796-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1796-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1796-L1797) · [Before (L1868-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1868-L1870)

```diff
-   font-size: 3rem;
-   justify-content: center;
-   padding: 2rem
+   gap: .5rem;
+   margin: .4rem 0 .6rem
```

#### 309. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1873-L1875` → after: `L1800-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1800-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1800-L1802) · [Before (L1873-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1873-L1875)

```diff
- .LBIncreaseWrapper {
-   height: 20vmin;
-   width: 100%
+ .StudioAiAnswerText p.StudioAiKidGoingWell svg {
+   color: #1dd06d;
+   flex-shrink: 0
```

#### 310. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1878` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1805-L1806) · [Before (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1878)

```diff
- .LBIncreaseDiv {
+ .StudioAiAnswerSection h3 {
+   align-items: center;
```

#### 311. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1880-L1883` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1808) · [Before (L1880-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1880-L1883)

```diff
-   margin: auto;
-   padding-top: 7vmin;
-   width: -moz-fit-content;
-   width: fit-content
+   gap: .5rem
```

#### 312. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1886-L1893` → after: `L1811-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1811-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1811-L1812) · [Before (L1886-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1886-L1893)

```diff
- .TriangleUp {
-   border-bottom: 3vmin solid #07cc00;
-   border-left: 1.5vmin solid transparent;
-   border-right: 1.5vmin solid transparent;
-   height: 0;
-   margin-right: 1.5vmin;
-   margin-top: 1.3vmin;
-   width: 0
+ .StudioAiAnswerSection-goingWell h3 svg {
+   color: #1dd06d
```

#### 313. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1896-L1897` → after: `L1815-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1815-L1816) · [Before (L1896-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1896-L1897)

```diff
- .LBIncreaseText {
-   font-size: 4vmin
+ .StudioAiAnswerSection-fixFirst h3 svg {
+   color: #fcd373
```

#### 314. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1900-L1908` → after: `L1819-L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1819-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1819-L1820) · [Before (L1900-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1900-L1908)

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
+ .StudioAiAnswerSection-tryNext h3 svg {
+   color: #85baff
```

#### 315. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1911-L1916` → after: `L1823-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1823-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1823-L1827) · [Before (L1911-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1911-L1916)

```diff
- .SettingsMenu .SettingsMenuRight {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.25rem;
-   overflow-y: scroll
+ .StudioAiNextChange {
+   background-color: rgba(57, 73, 128, .4);
+   border: 2px solid rgba(255, 185, 20, .35);
+   margin: .5rem 0 .75rem;
+   padding: .6rem .9rem
```

#### 316. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1919-L1920` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1830-L1831) · [Before (L1919-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1919-L1920)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner {
-   box-sizing: border-box;
+ .StudioAiNextChange h4 {
+   align-items: center;
```

#### 317. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1922-L1923` → after: `L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1833) · [Before (L1922-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1922-L1923)

```diff
-   flex-direction: column;
-   flex-grow: 1;
+   font-size: 1.15rem;
```

#### 318. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1925-L1927` → after: `L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1835) · [Before (L1925-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1925-L1927)

```diff
-   max-width: 60rem;
-   padding: 2rem;
-   width: 100%
+   margin: 0 0 .35rem
```

#### 319. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1930-L1935` → after: `L1838-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1838-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1838-L1839) · [Before (L1930-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1930-L1935)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   opacity: 1;
-   padding: 1rem
+ .StudioAiNextChange h4 svg {
+   color: #ffb914
```

#### 320. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1938-L1939` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1842-L1843) · [Before (L1938-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1938-L1939)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxWarning {
-   border: 1px solid #ffb914
+ .StudioAiNextChange>:last-child {
+   margin-bottom: 0
```

#### 321. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1942-L1943` → after: `L1846-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1846-L1847) · [Before (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1942-L1943)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxFeatured {
-   border-color: #ffb914
+ .StudioAiNextChange strong {
+   color: #fff
```

#### 322. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1946-L1948` → after: `L1850-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1850-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1850-L1856) · [Before (L1946-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1946-L1948)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxDisabled {
-   opacity: .5;
-   pointer-events: none
+ .StudioAiNextChangeProgress {
+   border: 1px solid hsla(0, 0%, 95%, .1);
+   color: #cfcfcf;
+   font-size: .9rem;
+   font-weight: 700;
+   margin-left: auto;
+   padding: 0 .6rem
```

#### 323. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1951-L1954` → after: `L1859-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1859-L1861) · [Before (L1951-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1951-L1954)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup {
-   display: flex;
-   flex-direction: column;
-   gap: 0
+ .StudioAiNextChangeProgress.StudioAiNextChangeProgressDone {
+   border-color: #1dd06d;
+   color: #1dd06d
```

#### 324. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1957-L1960` → after: `L1864-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1864-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1864-L1866) · [Before (L1957-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1957-L1960)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:first-of-type {
-   border-bottom: none;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
+ .StudioAiAnswerText ol.StudioAiNextChangeSteps {
+   list-style: none;
+   padding-left: 0
```

#### 325. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1963-L1966` → after: `L1869-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1869-L1870) · [Before (L1963-L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1963-L1966)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:first-of-type):not(:last-of-type) {
-   border-bottom: none;
-   border-radius: 0;
-   border-top: none
+ .StudioAiNextChangeStep {
+   margin: .3rem 0
```

#### 326. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1969-L1972` → after: `L1873-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1873-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1873-L1877) · [Before (L1969-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1969-L1972)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:last-of-type {
-   border-top: none;
-   border-top-left-radius: 0;
-   border-top-right-radius: 0
+ .StudioAiNextChangeStep>label {
+   align-items: flex-start;
+   cursor: pointer;
+   display: flex;
+   gap: .6rem
```

#### 327. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1975-L1976` → after: `L1880-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1880-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1880-L1886) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1975-L1976)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .VerticalChunkLoadSlider .rangeslider {
-   width: 35%
+ .StudioAiNextChangeStep input {
+   accent-color: #1dd06d;
+   cursor: pointer;
+   flex-shrink: 0;
+   height: 1.15rem;
+   margin: .2rem 0 0;
+   width: 1.15rem
```

#### 328. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1979-L1985` → after: `L1889-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1889-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1889-L1891) · [Before (L1979-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1979-L1985)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsBoxWarning {
-   background-color: #ffb914;
-   border: 1px solid #ffb914;
-   color: #000;
-   font-size: 1rem;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .StudioAiNextChangeStep.StudioAiNextChangeStepDone>label>span {
+   color: #a4a4a4;
+   text-decoration: line-through
```

#### 329. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1988-L1990` → after: `L1894-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1894-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1894-L1896) · [Before (L1988-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1988-L1990)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightFooter {
-   border-top: 2px solid hsla(0, 0%, 95%, .1);
-   box-sizing: border-box;
+ .StudioAiAnswerText p.StudioAiNextChangeTarget {
+   align-items: baseline;
+   border-top: 1px solid hsla(0, 0%, 95%, .1);
```

#### 330. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1992-L1994` → after: `L1898-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1898-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1898-L1900) · [Before (L1992-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1992-L1994)

```diff
-   justify-content: flex-end;
-   padding: .5rem 1rem;
-   width: 100%
+   gap: .6rem;
+   margin-top: .5rem;
+   padding-top: .45rem
```

#### 331. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L1997-L1998` → after: `L1903-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1903-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1903-L1905) · [Before (L1997-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L1997-L1998)

```diff
- .SettingBoxWithButton {
-   gap: .5rem 1rem
+ .StudioAiAnswerText p.StudioAiNextChangeTarget svg {
+   color: #1dd06d;
+   flex-shrink: 0
```

#### 332. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2001-L2003` → after: `L1908-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1908-L1909) · [Before (L2001-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2001-L2003)

```diff
- .SegmentedSettingRow,
- .SettingBoxWithButton {
-   align-items: center;
+ .StudioAiAnswerText p.StudioAiNextChangeThen {
+   align-items: baseline;
```

#### 333. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2005-L2006` → after: `L1911-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1911-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1911-L1912) · [Before (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2005-L2006)

```diff
-   flex-wrap: wrap;
-   justify-content: space-between
+   gap: .6rem;
+   margin-top: .5rem
```

#### 334. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2009-L2010` → after: `L1915-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1915-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1915-L1917) · [Before (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2009-L2010)

```diff
- .SegmentedSettingRow {
-   gap: .75rem
+ .StudioAiAnswerText p.StudioAiNextChangeThen svg {
+   color: #85baff;
+   flex-shrink: 0
```

#### 335. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2013-L2015` → after: `L1920-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1920-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1920-L1922) · [Before (L2013-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2013-L2015)

```diff
- .CheckboxContainer {
-   color: #fff;
-   cursor: pointer
+ .StudioAiNextChange .StudioAiNextChangeCode {
+   background-color: #303a59;
+   margin: .5rem 0
```

#### 336. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2018-L2019` → after: `L1925-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1925-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1925-L1929) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2018-L2019)

```diff
- .CheckboxContainer .CheckboxInputAndText {
-   display: flex
+ .StudioAiNextChange .StudioAiNextChangeCode .StudioAiTrackLineHeader>span {
+   align-items: center;
+   color: #cfcfcf;
+   display: inline-flex;
+   gap: .4rem
```

#### 337. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2022-L2025` → after: `L1932-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1932-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1932-L1933) · [Before (L2022-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2022-L2025)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxText {
-   font-size: 1.25rem;
-   margin-left: 1rem;
-   text-align: left
+ .StudioAiNextChange .StudioAiNextChangeCode pre {
+   font-size: 1.05em
```

#### 338. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2028-L2032` → after: `L1936-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1936-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1936-L1940) · [Before (L2028-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2028-L2032)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxDescription {
-   color: #cfcfcf;
-   font-size: .9rem;
-   margin-left: 1rem;
-   text-align: left
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck,
+ .StudioAiAnswerText p.StudioAiNextChangeWhere {
+   font-size: .95em;
+   margin: .4rem 0 0;
+   overflow-wrap: anywhere
```

#### 339. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2035-L2037` → after: `L1943-L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1943-L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1943-L1944) · [Before (L2035-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2035-L2037)

```diff
- .SettingsTextDiv {
-   font-size: 1.25rem;
-   margin-top: .7rem
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck {
+   color: #fcd373
```

#### 340. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2040-L2041` → after: `L1947-L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1947-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1947-L1948) · [Before (L2040-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2040-L2041)

```diff
- .SettingsTextInputCircleInfo {
-   margin-left: .7rem
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck.StudioAiNextChangeCodeAdd {
+   color: inherit
```

#### 341. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2044-L2049` → after: `L1951-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1951-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1951-L1953) · [Before (L2044-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2044-L2049)

```diff
- .SettingsTextInput {
-   font-size: 1.1rem;
-   margin-top: 1rem;
-   padding: .8rem;
-   text-align: start;
-   width: 25rem
+ .StudioAiNextChangeCode p.StudioAiNextChangeWhere {
+   border-top: 1px dashed hsla(0, 0%, 95%, .1);
+   padding-top: .35rem
```

#### 342. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2052-L2053` → after: `L1956-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1956-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1956-L1970) · [Before (L2052-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2052-L2053)

```diff
- .SliderText {
-   color: #fff
+ .StudioAiNextChangeTitle {
+   color: #fff;
+   font-weight: 700
+ }
+ 
+ .StudioAiNextChangeBasis {
+   color: #cfcfcf;
+   font-size: .9rem;
+   white-space: normal
+ }
+ 
+ .StudioAiCheckPlan {
+   border: 1px dashed hsla(0, 0%, 95%, .1);
+   margin-top: .5rem;
+   padding: .45rem .75rem
```

#### 343. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2056-L2057` → after: `L1973-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1973-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1973-L1975) · [Before (L2056-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2056-L2057)

```diff
- .SettingsSlider {
-   margin: auto
+ .StudioAiCheckPlan p {
+   margin: .2rem 0 0;
+   overflow-wrap: anywhere
```

#### 344. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2060` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1978) · [Before (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2060)

```diff
- .SliderHeader {
+ .StudioAiCheckPlan p.StudioAiCheckPlanTitle {
```

#### 345. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2063-L2065` → after: `L1981-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1981-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1981-L1983) · [Before (L2063-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2063-L2065)

```diff
-   gap: .75rem;
-   justify-content: space-between;
-   min-height: 2rem
+   font-weight: 700;
+   gap: .5rem;
+   margin: 0
```

#### 346. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2068-L2071` → after: `L1986-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1986-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1986-L1987) · [Before (L2068-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2068-L2071)

```diff
- @media(pointer:coarse) {
-   .SliderHeader {
-     min-height: 44px
-   }
+ .StudioAiCheckPlan p.StudioAiCheckPlanTitle svg {
+   color: #1dd06d
```

#### 347. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2074-L2075` → after: `L1990-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1990-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1990-L1992) · [Before (L2074-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2074-L2075)

```diff
- .SliderHeader .SliderText {
-   min-width: 0
+ .StudioAiCheckPlan p.StudioAiCheckPlanOneLine {
+   align-items: baseline;
+   font-weight: inherit
```

#### 348. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2078-L2080` → after: `L1995-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1995-L1996) · [Before (L2078-L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2078-L2080)

```diff
- .SliderHeader .SecondaryButton {
-   flex-shrink: 0;
-   font-size: 1rem
+ .StudioAiCheckPlan p.StudioAiCheckPlanOneLine svg {
+   flex-shrink: 0
```

#### 349. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2083-L2088` → after: `L1999-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L1999-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L1999-L2001) · [Before (L2083-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2083-L2088)

```diff
- @media(pointer:coarse) {
-   .SliderHeader .SecondaryButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioAiCheckPlan p.StudioAiCheckPlanUndo {
+   color: #cfcfcf;
+   font-size: .95em
```

#### 350. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2091-L2092` → after: `L2004-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2004-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2004-L2008) · [Before (L2091-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2091-L2092)

```diff
- .SliderDiv {
-   margin: auto
+ .StudioAiAnswerText .StudioAiDataFacts {
+   background-color: rgba(57, 73, 128, .4);
+   border-left: .3rem solid #85baff;
+   margin: .6rem 0;
+   padding: .45rem .75rem
```

#### 351. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2095-L2096` → after: `L2011-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2011-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2011-L2016) · [Before (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2095-L2096)

```diff
- .SliderCapped .rangeslider {
-   background-image: linear-gradient(to right, transparent calc(16px + (100% - 32px)*var(--slider-selectable)), hsla(0, 0%, 51%, .5) calc(16px + (100% - 32px)*var(--slider-selectable)))
+ .StudioAiAnswerText .StudioAiDataFacts p.StudioAiDataFactsTitle {
+   align-items: center;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   margin: 0
```

#### 352. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2099-L2101` → after: `L2019-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2019-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2019-L2020) · [Before (L2099-L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2099-L2101)

```diff
- .SettingNote {
-   color: #cfcfcf;
-   font-size: 1rem
+ .StudioAiAnswerText .StudioAiDataFacts p.StudioAiDataFactsTitle svg {
+   color: #85baff
```

#### 353. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2104-L2105` → after: `L2023-L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2023-L2024) · [Before (L2104-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2104-L2105)

```diff
- .CheckboxContainer .SettingNote {
-   margin-top: .4rem
+ .StudioAiAnswerText .StudioAiDataFacts ul {
+   margin: .2rem 0 0
```

#### 354. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2108-L2113` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2027-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2027-L2028) · [Before (L2108-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2108-L2113)

```diff
- .rangeslider {
-   background: #1a1f2e;
-   border-radius: 0;
-   margin: 20px 0;
-   position: relative;
-   touch-action: none
+ .StudioAiAnswerText .StudioAiDataFacts li {
+   overflow-wrap: anywhere
```

#### 355. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2116-L2120` → after: `L2031-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2031-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2031-L2033) · [Before (L2116-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2116-L2120)

```diff
- .rangeslider,
- .rangeslider .rangeslider__fill {
-   border-radius: 0;
-   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4);
-   display: block
+ .StudioAiAnswerText .StudioAiDataFacts li.StudioAiHardestSteps ol {
+   margin: .1rem 0 0;
+   padding-left: 1.4rem
```

#### 356. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2123-L2130` → after: `L2036-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2036-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2036-L2039) · [Before (L2123-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2123-L2130)

```diff
- .rangeslider .rangeslider__handle {
-   background: #f2f2f2;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: 0 1px 3px rgba(0, 0, 0, .4), 0 -1px 3px rgba(0, 0, 0, .4);
-   cursor: pointer;
-   display: inline-block;
-   position: absolute
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiAlsoInData {
+   background-color: transparent;
+   border-left-color: hsla(0, 0%, 95%, .1);
+   margin-top: -.3rem
```

#### 357. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2133-L2138` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2042-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2042-L2043) · [Before (L2133-L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2133-L2138)

```diff
- @media(pointer:coarse) {
-   .rangeslider .rangeslider__handle:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiAlsoInData p.StudioAiDataFactsTitle svg {
+   color: #cfcfcf
```

#### 358. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2141-L2142` → after: `L2046-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2046-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2046-L2048) · [Before (L2141-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2141-L2142)

```diff
- .rangeslider .rangeslider__handle .rangeslider__active {
-   opacity: 1
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents {
+   background-color: transparent;
+   border-left-color: hsla(0, 0%, 95%, .1)
```

#### 359. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2145-L2156` → after: `L2051-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2051-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2051-L2057) · [Before (L2145-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2145-L2156)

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
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   list-style: none
```

#### 360. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2159-L2162` → after: `L2060-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2060-L2061) · [Before (L2159-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2159-L2162)

```diff
- .rangeslider .rangeslider__handle-tooltip span {
-   display: inline-block;
-   line-height: 100%;
-   margin-top: 12px
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle::-webkit-details-marker {
+   display: none
```

#### 361. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2165-L2169` → after: `L2064-L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2064-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2064-L2065) · [Before (L2165-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2165-L2169)

```diff
- .rangeslider .rangeslider__handle-tooltip:after {
-   content: " ";
-   height: 0;
-   position: absolute;
-   width: 0
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle svg {
+   color: #cfcfcf
```

#### 362. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2172-L2173` → after: `L2068-L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2068-L2069) · [Before (L2172-L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2172-L2173)

```diff
- .rangeslider-horizontal {
-   height: 12px
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle svg.StudioAiYourEventsCaret {
+   transition: transform .15s
```

#### 363. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2176-L2179` → after: `L2072-L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2072-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2072-L2074) · [Before (L2176-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2176-L2179)

```diff
- .rangeslider-horizontal .rangeslider__fill {
-   background-color: #2e80ee;
-   height: 100%;
-   top: 0
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents p.StudioAiYourEventsHint {
+   color: #cfcfcf;
+   margin: .2rem 0 0
```

#### 364. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2182-L2186` → after: `L2077-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2077-L2078) · [Before (L2182-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2182-L2186)

```diff
- .rangeslider-horizontal .rangeslider__handle {
-   height: 30px;
-   top: 50%;
-   transform: translate3d(-50%, -50%, 0);
-   width: 30px
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents[open]>summary svg.StudioAiYourEventsCaret {
+   transform: rotate(90deg)
```

#### 365. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2189-L2198` → after: `L2081-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2081-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2081-L2085) · [Before (L2189-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2189-L2198)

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
+ .StudioAiAnswerText .StudioAiMeasureFirst {
+   background-color: rgba(57, 73, 128, .4);
+   border-left: .3rem solid #fcd373;
+   margin: .6rem 0;
+   padding: .45rem .75rem
```

#### 366. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2201-L2202` → after: `L2088-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2088-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2088-L2089) · [Before (L2201-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2201-L2202)

```diff
- .rangeslider-horizontal .rangeslider__handle-tooltip {
-   top: -55px
+ .StudioAiAnswerText .StudioAiMeasureFirst p {
+   margin: .2rem 0 0
```

#### 367. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2205-L2211` → after: `L2092-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2092-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2092-L2096) · [Before (L2205-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2205-L2211)

```diff
- .rangeslider-horizontal .rangeslider__handle-tooltip:after {
-   border-left: 8px solid transparent;
-   border-right: 8px solid transparent;
-   border-top: 8px solid #394980;
-   bottom: -8px;
-   left: 50%;
-   transform: translate3d(-50%, 0, 0)
+ .StudioAiAnswerText .StudioAiMeasureFirst p.StudioAiMeasureFirstTitle {
+   align-items: baseline;
+   display: flex;
+   gap: .5rem;
+   margin: 0
```

#### 368. `bundles/preprod.bloxd.io/chunks/css/115.css` (Changed code · before: `L2214-L2218` → after: `L2099-L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058R2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-201da1667f6b87f58570b9de84b4242e432fd22b521590b5dd00d94b8d88f058) · [After (L2099-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/css/115.css#L2099-L2100) · [Before (L2214-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/css/115.css#L2214-L2218)

```diff
- .rangeslider-vertical {
-   background-color: transparent;
-   height: 150px;
-   margin: 20px auto;
-   max-width: 10px
+ .StudioAiAnswerText .StudioAiMeasureFirst p.StudioAiMeasureFirstTitle svg {
+   color: #fcd373
```
