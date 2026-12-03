# Changed — Bundle Modifications Report (Part 001 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `1 / 90` (**369** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/110.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/css/110.css` (549 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e)

#### 1. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1-L2` → after: `L1-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1-L7) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1-L2)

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

#### 2. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L5-L7` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L10-L12) · [Before (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L5-L7)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html {
-     --touch-hotbar-right-reserve: calc(19.125rem + var(--hud-inset-right) + max(2.25rem, 18px))
+ @media(min-width:1201px) {
+   .StudioGamePage {
+     max-width: 80rem
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L11-L14` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L16-L17) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L11-L14)

```diff
- @property --touch-hotbar-ends-spare {
-   syntax: "<length>";
-   inherits: false;
-   initial-value: 0
+ .StudioGamePage .SchematicPage .SchematicPageBody {
+   padding: 2rem
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L17-L20` → after: `L20-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L20-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L20-L27) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L17-L20)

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

#### 5. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L23-L24` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L30-L32) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L23-L24)

```diff
- html.TouchHotbar {
-   --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--h … [truncated]
+ .StudioGamePage .StudioGamePageCentredMessage.StudioGamePageError .svg-inline--fa {
+   color: #ffb914;
+   font-size: 3rem
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L27-L30` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L35-L36) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L27-L30)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-row-reach: calc(calc(max(12px, var(--hud-safe-bottom, 0px)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5 … [truncated]
-   }
+ .StudioGamePage .StudioGamePageCentredMessage.StudioGamePageError div {
+   font-size: 1.25rem
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L33-L34` → after: `L39-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L39-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L39-L50) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L33-L34)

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

#### 8. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L37-L40` → after: `L53-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L53-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L53-L59) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L37-L40)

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

#### 9. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L43-L46` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L62-L65) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L43-L46)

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

#### 10. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L49-L52` → after: `L68-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L68-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L68-L74) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L49-L52)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + max(clamp(40px, 5.5rem, 52px), min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (0px)) / 10)), min(4.75rem, calc(calc(100v … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo {
+   display: flex;
+   flex: 1 1 20rem;
+   flex-direction: column;
+   gap: .4rem;
+   min-width: 0
+ }
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L54-L56` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L76-L80) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L54-L56)

```diff
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (0px)) / 10)), min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L59-L62` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L83-L89) · [Before (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L59-L62)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove {
-     --touch-cluster-row-reach: calc(max(12px, var(--hud-safe-bottom, 0px)) + min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10) + calc(4.4rem + 2px + 0.5rem))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageTitleGroup {
+   align-items: center;
+   display: flex;
+   flex: 1 1 12rem;
+   flex-wrap: wrap;
+   gap: .75rem;
+   min-width: 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L65-L69` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L92-L95) · [Before (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L65-L69)

```diff
- html.TouchHotbar {
-   --hotbar-shop-width: 0px;
-   --hotbar-bag-width: 0px;
-   --hotbar-ends-width: calc(var(--hotbar-shop-width) + var(--hotbar-bag-width));
-   --touch-hotbar-default-width: calc(10*min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - calc(7.8rem + 24px) - (var(--hotbar-ends-width))) / 10)), min(4.75rem, (100vw  … [truncated]
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageTitle {
+   font-size: 1.75rem;
+   margin: 0;
+   word-break: break-word
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L72-L75` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L98-L107) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L72-L75)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar {
-     --touch-hotbar-default-width: calc(10*min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (var(--hotbar-ends-width))) / 10)), min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-r … [truncated]
-   }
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

#### 15. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L78-L79` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L110-L114) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L78-L79)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove).TouchHotbarHasShop {
-   --hotbar-shop-width: calc(clamp(40px, 5.5rem, 52px) + 0.3rem)
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu .StudioGamePageLiveCcuDot {
+   animation: StudioGamePageLiveCcuPulse 1.6s ease-in-out infinite;
+   background-color: #1dd06d;
+   height: .45rem;
+   width: .45rem
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L82-L83` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L117-L118) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L82-L83)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove).TouchHotbarHasBag {
-   --hotbar-bag-width: calc(clamp(40px, 5.5rem, 52px) + 0.3rem)
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu.StudioGamePageLiveCcuUnknown {
+   color: #cfcfcf
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L86-L87` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L121-L123) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L86-L87)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch- … [truncated]
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageLiveCcu.StudioGamePageLiveCcuUnknown .StudioGamePageLiveCcuDot {
+   animation: none;
+   background-color: #838383
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L90-L93` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L126-L132) · [Before (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L90-L93)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (0px)) … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips {
+   align-items: flex-end;
+   display: flex;
+   flex-direction: column;
+   flex-shrink: 0;
+   gap: .3rem;
+   margin-left: auto
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L96-L99` → after: `L135-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L135-L141) · [Before (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L96-L99)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar body {
-     --touch-hotbar-slots-top: calc(calc(max(12px, var(--hud-inset-bottom)) + calc(-1 * var(--hud-hotbar-dy, 0) * var(--hud-viewport-height))) + min(max(min(24px, min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem) / 10)), min(4.75rem, (ca … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip {
+   background-color: #394980;
+   color: #cfcfcf;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .15rem .6rem;
+   text-transform: uppercase
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L102-L103` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L144-L146) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L102-L103)

```diff
- html.TouchHotbar body {
-   --touch-hotbar-bars-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 2px)
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip.StudioGamePageStatusChipPublished {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L106-L109` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L149-L151) · [Before (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L106-L109)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbarKeysAbove body {
-     --touch-hotbar-keys-above-reach: calc(var(--touch-hotbar-slots-top) + 160px + clamp(40px, 5.5rem, 52px))
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageStatusChip.StudioGamePageStatusChipTakenDown {
+   background-color: hsla(0, 96%, 69%, .15);
+   color: #ff8a80
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L112-L114` → after: `L154-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L154-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L154-L166) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L112-L114)

```diff
- html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
- html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-   --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 4px + 1.9rem + clamp(40px, 5.5rem, 52px))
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

#### 23. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L117` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L169-L172) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L117)

```diff
- @media(orientation:portrait)and (max-width:600px) {
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip.StudioGamePageApprovalChipPassed {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
+ }
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L119-L121` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L174-L176) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L119-L121)

```diff
-   html.TouchHotbarKeysAbove.TouchHotbarHasBag body,
-   html.TouchHotbarKeysAbove.TouchHotbarHasShop body {
-     --touch-hotbar-open-keys-reach: calc(var(--touch-hotbar-slots-top) + 4.9rem + 6px + clamp(40px, 5.5rem, 52px))
+ @media(hover:hover) {
+   .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip:hover {
+     filter: brightness(1.2)
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L125-L126` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L180-L181) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L125-L126)

```diff
- :root {
-   --touch-hotbar-ends-spare: calc(min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - calc(7.8rem + 24px) - (calc(2 * (clamp(40px, 5.5rem, 52px) + 0.3rem)))) / 10)), min( … [truncated]
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip.pad-focused {
+   filter: brightness(1.2)
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L129-L131` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L184-L186) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L129-L131)

```diff
- @media(orientation:portrait) {
-   :root {
-     --touch-hotbar-ends-spare: calc(min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (calc(2 * (clamp(40px, 5.5rem, 52px) + 0.3rem)))) / 10)), min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - v … [truncated]
+ @media(hover:none) {
+   .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageTitleRow .StudioGamePageStatusChips .StudioGamePageApprovalChip:active {
+     filter: brightness(1.2)
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L135-L138` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L190-L195) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L135-L138)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   :root {
-     --touch-hotbar-ends-spare: -1px
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .9rem;
+   gap: .25rem .6rem
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L141-L146` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L198-L201) · [Before (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L141-L146)

```diff
- html.TouchHotbar .BottomMiddleElements {
-   --hotbar-slot: min(max(min(24px, min(4.75rem, (100vw - calc(158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left)) - var(--touch-hotbar-right-reserve) - calc(7.8rem + 24px) - (var(--hotbar-ends-width)))/10)), min(4.75rem, (100vw - calc(158px + var(--notc … [truncated]
-   --hotbar-slots-width: calc(var(--hotbar-slot)*10 + 1.8rem);
-   left: calc((158px + var(--notchLeft) + var(--hud-inset-left) - var(--hud-auto-inset-left) - var(--touch-hotbar-right-reserve) + var(--hud-inset-right) - var(--hud-inset-left) + var(--hotbar-shop-width) - var(--hotbar-bag-width))/2 - .75rem + var(--hud-hotbar-dx, 0)*100vw);
-   position: relative;
-   top: calc(var(--hud-hotbar-dy, 0)*var(--hud-viewport-height))
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta>*+:before {
+   content: "•";
+   margin-right: .6rem;
+   opacity: .35
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L149-L153` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L204-L205) · [Before (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L149-L153)

```diff
- @media(orientation:portrait) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(4.75rem, calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 9.3rem - 24px - var(--hotbar-ends-width))/10)), min(4.75rem, calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 9.3rem - 24px - var(--hotbar-ends-width))/10) … [truncated]
-     left: calc((var(--hotbar-shop-width) - var(--hotbar-bag-width))/2 - .75rem + var(--hud-hotbar-dx, 0)*100vw)
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageCategory {
+   color: #cfcfcf
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L156-L159` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L208-L210) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L156-L159)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   html.TouchHotbar .BottomMiddleElements {
-     --hotbar-slot: min(max(min(24px, min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem)/10)), min(4.75rem, (calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - 1.8rem)/10) * var(--hud-hotbar-scale, 1)), (calc(100vw -  … [truncated]
-   }
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageCategory span {
+   color: #fff;
+   font-weight: 800
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L162-L164` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L213-L215) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L162-L164)

```diff
- html.TouchHotbar:not(.TouchHotbarKeysAbove).TouchHotbarHasBag .BottomMiddleElements,
- html.TouchHotbar:not(.TouchHotbarKeysAbove).TouchHotbarHasShop .BottomMiddleElements {
-   min-height: calc(clamp(40px, 5.5rem, 52px) + max(0px, 12px - var(--hud-inset-bottom)))
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePagePublishedAt,
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageUpdatedAt {
+   color: #cfcfcf
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L167-L210` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L218-L221) · [Before (L167-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L167-L210)

```diff
- @media(min-width:601px), (orientation:landscape) {
- 
-   html.TouchHotbar.TouchHotbarKeysAbove.TouchHotbarHasBag .BottomMiddleElements,
-   html.TouchHotbar.TouchHotbarKeysAbove.TouchHotbarHasShop .BottomMiddleElements {
-     --hotbar-keys-reach: calc(clamp(40px, 5.5rem, 52px) + 8px);
-     padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove.TouchHotbarHasBag .BottomMiddleElements>.BottomScreenMessage,
-   html.TouchHotbar.TouchHotbarKeysAbove.TouchHotbarHasShop .BottomMiddleElements>.BottomScreenMessage {
-     margin-bottom: clamp(40px, 5.5rem, 52px)
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove.TouchHotbarHasShop.TouchHotbarHasBag .BottomMiddleElements {
-     --hotbar-keys-reach: calc(clamp(40px, 5.5rem, 52px)*2 + 14px)
-   }
- ... (28 more removed lines; see GitHub link above)
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageFavourites {
+   align-items: center;
+   display: flex;
+   font-weight: 800
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L213-L214` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L224-L226) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L213-L214)

```diff
- .BottomMiddleElements.TouchInventoryOpen {
-   z-index: 16
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderMeta .StudioGamePageFavourites .svg-inline--fa {
+   color: #fc6464;
+   margin-right: .35rem
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L217-L222` → after: `L229-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L229-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L229-L235) · [Before (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L217-L222)

```diff
- .BottomMiddleElements.TouchInventoryOpen .HotBarRow>:not(.HotBarContainer),
- .BottomMiddleElements.TouchInventoryOpen .SelectedItemName,
- .BottomMiddleElements.TouchInventoryOpen>:not(.HotBarRow, .BottomScreenStatBarList, .AuraBarWrapper),
- .HotBarContainer.Touch.PopupOpen .HotBarArrow,
- .HotBarContainer.Touch.PopupOpen .TouchInventoryKeys {
-   visibility: hidden
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   margin-top: auto;
+   padding-top: .5rem
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L225-L226` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L238-L239) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L225-L226)

```diff
- .HotBarContainer.Touch {
-   margin-bottom: max(0px, 12px - var(--hud-inset-bottom))
+ .StudioGamePage .StudioGamePageHeader .StudioGamePageHeaderInfo .StudioGamePageHeaderActions .ButtonBody {
+   padding: .5rem 1rem
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L229-L233` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L242-L246) · [Before (L229-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L229-L233)

```diff
- .HotBarContainer.Touch .HotBar {
-   align-items: center;
-   gap: 12px;
-   height: auto;
-   width: auto
+ .StudioGamePage .StudioGamePageTabs {
+   display: flex;
+   font-size: 1.6rem;
+   gap: 1rem;
+   padding-left: 1rem
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L236-L239` → after: `L249-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L249-L254) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L236-L239)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem {
-   height: calc(var(--hotbar-slot, 4.75rem) - .5rem);
-   transition: transform .12s;
-   width: calc(var(--hotbar-slot, 4.75rem) - .5rem)
+ .StudioGamePage .StudioGamePageContent {
+   background-color: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-sizing: border-box;
+   width: 100%
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L242-L246` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L257-L258) · [Before (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L242-L246)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected {
-   contain: size layout style;
-   transform: scale(1.1);
-   transform-origin: 50% 100%;
-   z-index: 1
+ .StudioGamePage .StudioGamePageAi {
+   padding: 2rem 2rem 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L249-L254` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L261-L262) · [Before (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L249-L254)

```diff
- .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before {
-   background: linear-gradient(#f5c542, #f5c542) 0 0/9px 3px no-repeat, linear-gradient(#f5c542, #f5c542) 0 0/3px 9px no-repeat, linear-gradient(#f5c542, #f5c542) 100% 0/9px 3px no-repeat, linear-gradient(#f5c542, #f5c542) 100% 0/3px 9px no-repeat, linear-gradient(#f5c542, #f5c542 … [truncated]
-   content: "";
-   inset: calc(-.25rem - 4px);
-   pointer-events: none;
-   position: absolute
+ .StudioGamePage .StudioGamePageAiHidden {
+   display: none
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L257-L261` → after: `L265-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L265-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L265-L269) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L257-L261)

```diff
- @media(forced-colors:active) {
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before {
-     background: linear-gradient(Highlight, Highlight) 0 0/9px 3px no-repeat, linear-gradient(Highlight, Highlight) 0 0/3px 9px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/9px 3px no-repeat, linear-gradient(Highlight, Highlight) 100% 0/3px 9px no-repeat, linear-gradien … [truncated]
-     color: CanvasText;
-     forced-color-adjust: none
+ @keyframes StudioGamePageLiveCcuPulse {
+ 
+   0%,
+   to {
+     opacity: 1
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L264-L265` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L272-L273) · [Before (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L264-L265)

```diff
-   .HotBarContainer.Touch .HotBar .HotBarGameItemsContainer .InvenItem.Selected:before>* {
-     forced-color-adjust: auto
+   50% {
+     opacity: .25
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L269-L280` → after: `L277-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L277-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L277-L281) · [Before (L269-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L269-L280)

```diff
- .HotBarContainer.Touch .HotBarArrow {
-   align-items: center;
-   background-color: var(--hud-key-face, rgba(60, 75, 104, .72));
-   border: 2px solid #0f0f0f;
-   box-shadow: inset 0 1.5px 0 var(--hud-key-bevel, #586e99), 0 3px 0 #1a1f2e;
-   box-sizing: border-box;
-   color: #fff;
-   display: flex;
-   flex-direction: column;
-   justify-content: center;
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
+ .StudioOpenedStat {
+   animation: StudioOpenedStatFlash 1.5s ease-out;
+   outline: .2rem solid transparent;
+   outline-offset: .3rem;
+   scroll-margin-top: 1rem
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L283-L285` → after: `L284-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L284-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L284-L288) · [Before (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L283-L285)

```diff
- .HotBarContainer.Touch .HotBarArrow .svg-inline--fa,
- .HotBarContainer.Touch .HotBarArrow.svg-inline--fa {
-   paint-order: stroke fill
+ @media(prefers-reduced-motion:reduce) {
+   .StudioOpenedStat {
+     animation: none;
+     outline-color: #ffb914
+   }
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L288-L293` → after: `L291-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L291-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L291-L300) · [Before (L288-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L288-L293)

```diff
- .HotBarContainer.Touch .HotBarArrow .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .HotBarArrow.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ @keyframes StudioOpenedStatFlash {
+ 
+   0%,
+   40% {
+     outline-color: #ffb914
+   }
+ 
+   to {
+     outline-color: transparent
+   }
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L296-L299` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L303-L307) · [Before (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L296-L299)

```diff
- .HotBarContainer.Touch .HotBarArrow[data-pressing] {
-   background-color: var(--hud-key-pressed, rgba(75, 94, 130, .72));
-   box-shadow: inset 0 1.5px 0 var(--hud-key-bevel, #586e99), 0 1px 0 #1a1f2e;
-   transform: translateY(2px)
+ .StudioTakedownBanner {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L302-L306` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L310-L311) · [Before (L302-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L302-L306)

```diff
- .HotBarContainer.Touch .HotBarArrow {
-   font-size: 2rem;
-   height: var(--hotbar-slot, 4.75rem);
-   position: relative;
-   width: 3rem
+ .StudioTakedownBanner .StudioTakedownBannerTitle {
+   font-weight: 800
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L309-L310` → after: `L314-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L314-L319) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L309-L310)

```diff
- .HotBarContainer.Touch .HotBarArrow[data-pressing] {
-   transition: none
+ .StudioTakedownBanner .StudioTakedownBannerReview {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   width: 100%
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L313-L314` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L322-L324) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L313-L314)

```diff
- .HotBarContainer.Touch .HotBarArrow[data-pressing] .ScaleOnHover {
-   color: var(--hud-key-lit, #ffb914)
+ .StudioTakedownBanner .StudioTakedownBannerReview textarea {
+   box-sizing: border-box;
+   width: 100%
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L317-L318` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L327-L328) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L317-L318)

```diff
- .HotBarContainer.Touch .HotBarArrow {
-   --arrow-outer-reach: 6px
+ .StudioTakedownBanner .StudioTakedownBannerError {
+   color: #ff8a80
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L321-L323` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L331) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L321-L323)

```diff
- .HotBarContainer.Touch .HotBarArrow>.UiItemIcon {
-   align-items: center;
-   box-sizing: border-box;
+ .StudioMetricsTab {
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L325-L327` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L333-L334) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L325-L327)

```diff
-   inset-block: calc(-1*max(6px, (44px - var(--hotbar-slot, 4.75rem))/2) - 2px);
-   justify-content: center;
-   position: absolute
+   flex-direction: column;
+   gap: 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L330-L333` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L337-L340) · [Before (L330-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L330-L333)

```diff
- .HotBarContainer.Touch .HotBarArrow.Previous>.UiItemIcon {
-   left: calc((var(--arrow-outer-reach) + 2px)*-1);
-   padding: 0 6px 0 var(--arrow-outer-reach);
-   right: -8px
+ .StudioMetricsTab .StudioMetricsSection {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L336-L339` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L343-L347) · [Before (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L336-L339)

```diff
- .HotBarContainer.Touch .HotBarArrow.Next>.UiItemIcon {
-   left: -8px;
-   padding: 0 var(--arrow-outer-reach) 0 6px;
-   right: calc((var(--arrow-outer-reach) + 2px)*-1)
+ .StudioMetricsTab .StudioMetricsSection .StudioMetricsSectionTitle {
+   color: #f2f2f2;
+   font-size: 1.4rem;
+   font-weight: 800;
+   margin: 0
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L342-L345` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L350-L353) · [Before (L342-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L342-L345)

```diff
- html.TouchHotbarKeysAbove .HotBarContainer.Touch .HotBarArrow,
- html:not(.TouchHotbarHasBag) .HotBarContainer.Touch .HotBarArrow.Next,
- html:not(.TouchHotbarHasShop) .HotBarContainer.Touch .HotBarArrow.Previous {
-   --arrow-outer-reach: 14px
+ .StudioMetricsTab .StudioMetricsSection .StudioMetricsSectionNote {
+   color: #cfcfcf;
+   font-size: .9rem;
+   margin: 0
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L348-L351` → after: `L356-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L356-L360) · [Before (L348-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L348-L351)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .HotBarContainer.Touch .HotBarArrow {
-     display: none
-   }
+ .StudioMetricsTab .StudioMetricsTabBody {
+   display: flex;
+   flex-direction: column;
+   gap: 2.5rem;
+   padding: 2rem
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L354-L361` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L363-L367) · [Before (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L354-L361)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --key-gap-reach: 0.15rem;
-   align-items: flex-end;
-   display: flex;
-   inset: auto calc(var(--locked-ends-shift, 0px) - clamp(40px, 5.5rem, 52px) - .3rem) 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 1
+ .StudioMetricsTab .StudioMetricsGrid {
+   grid-gap: 1rem;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(auto-fill, minmax(min(14rem, 100%), 1fr))
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L364-L368` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L370-L373) · [Before (L364-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L364-L368)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey {
-   --own-gap-reach: calc(var(--key-gap-reach)/var(--key-scale, 1));
-   font-size: calc(clamp(40px, 5.5rem, 52px)*.5);
-   height: clamp(40px, 5.5rem, 52px);
-   width: clamp(40px, 5.5rem, 52px)
+ @media(min-width:1201px) {
+   .StudioMetricsTab .StudioMetricsGrid {
+     grid-template-columns: repeat(3, 1fr)
+   }
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L371-L373` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L376-L379) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L371-L373)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey>.UiItemIcon {
-   align-items: center;
-   align-self: stretch;
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard {
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L375-L377` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L381) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L375-L377)

```diff
-   flex: 1 1;
-   justify-content: center;
-   margin: -2px
+   flex-direction: column
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L380` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L384) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L380)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey {
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody {
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L388-L391` → after: `L387-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L387-L390) · [Before (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L388-L391)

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

#### 62. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L394-L396` → after: `L393-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L393-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L393-L396) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L394-L396)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardIcon {
+   color: #ffb914;
+   flex-shrink: 0;
+   font-size: 1.5rem
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L399-L404` → after: `L399-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L399-L406) · [Before (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L399-L404)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey .svg-inline--fa path:only-of-type,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.svg-inline--fa path:only-of-type {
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

#### 64. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L407-L410` → after: `L409-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L409-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L409-L412) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L407-L410)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   background-color: #ffc53d;
-   box-shadow: inset 0 1.5px 0 #ffd060, 0 1px 0 #1a1f2e;
-   transform: translateY(2px)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText {
+   display: flex;
+   flex-direction: column;
+   min-width: 0
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L413-L415` → after: `L415-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L415-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L415-L420) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L413-L415)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey>.UiItemIcon {
-   margin-right: calc(var(--own-gap-reach)*-1 - 2px);
-   padding-right: var(--own-gap-reach)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardLabel {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-size: .85rem;
+   gap: .35rem
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L418-L419` → after: `L423-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L423-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L423-L428) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L418-L419)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] {
-   transition: none
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardValue {
+   font-size: 1.3rem;
+   font-weight: 800;
+   line-height: 1.3;
+   min-height: 1.3em;
+   word-break: break-word
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L422-L423` → after: `L431-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L431-L442) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L422-L423)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey[data-pressing] .ScaleOnHover {
-   color: #fff
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-size: .75rem;
+   gap: .25rem;
+   line-height: 1.3;
+   min-height: 1.3em
+ }
+ 
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange.StudioMetricCardChangeUp {
+   color: #1dd06d
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L426-L427` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L445-L446) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L426-L427)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.ShopKey.ShopKeyGlow {
-   animation: shopKeyGlow 1.4s ease-in-out 3
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardBody .StudioMetricCardText .StudioMetricCardChange.StudioMetricCardChangeDown {
+   color: #ff8a80
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L430` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L449) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L430)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey {
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardComparison {
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L432-L436` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L451-L452) · [Before (L432-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L432-L436)

```diff
-   background-color: #2e80ee;
-   border: 2px solid #0f0f0f;
-   box-shadow: inset 0 1.5px 0 #75abf4, 0 3px 0 #1a1f2e;
-   box-sizing: border-box;
-   color: #fff;
+   background-color: hsla(0, 0%, 64%, .15);
+   color: #a4a4a4;
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L438` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L454-L455) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L438)

```diff
-   flex-direction: column;
+   font-size: .75rem;
+   gap: .25rem;
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L440-L441` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L457-L459) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L440-L441)

```diff
-   pointer-events: auto;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000
+   line-height: 1.3;
+   min-height: 1.3em;
+   padding: .4rem 1rem
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L444-L446` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L462-L463) · [Before (L444-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L444-L446)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey .svg-inline--fa,
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard .StudioMetricCardComparison.StudioMetricCardComparisonAhead {
+   color: #1dd06d
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L449-L454` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L466-L467) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L449-L454)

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

#### 75. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L457-L461` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L470-L471) · [Before (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L457-L461)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey[data-pressing] {
-   background-color: #5497f1;
-   box-shadow: inset 0 1.5px 0 #75abf4, 0 1px 0 #1a1f2e;
-   transform: translateY(2px);
-   transition: none
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank {
+   border-color: var(--studioTopRankColour)
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L464-L465` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L474-L475) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L464-L465)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey {
-   margin-left: auto
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank .StudioMetricCardValue {
+   color: var(--studioTopRankColour)
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L468-L470` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L478-L479) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L468-L470)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.BagKey>.UiItemIcon {
-   margin-left: calc(var(--own-gap-reach)*-1 - 2px);
-   padding-left: var(--own-gap-reach)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank1 {
+   --studioTopRankColour: #5ce1d8
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L473-L474` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L482-L483) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L473-L474)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys .TouchInventoryKey.Hidden {
-   display: none
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank2 {
+   --studioTopRankColour: #ffb914
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L477-L480` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L486-L487) · [Before (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L477-L480)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys {
-   --key-gap-reach: 3px;
-   gap: 6px;
-   inset: auto auto calc(100% + 4px + 1.9rem) calc(3rem + 12px)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardTopRank.StudioMetricCardTopRank3 {
+   --studioTopRankColour: #cfcfcf
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L483-L484` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L490-L491) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L483-L484)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKeys.NoAuraBar {
-   bottom: calc(100% + 4px)
+ .StudioMetricsTab .StudioMetricsGrid .StudioMetricCard.StudioMetricCardPlaceholder .StudioMetricCardIcon {
+   color: #cfcfcf
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L487-L501` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L494-L495) · [Before (L487-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L487-L501)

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

#### 82. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L504-L505` → after: `L498-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L498-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L498-L505) · [Before (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L504-L505)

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

#### 83. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L508-L512` → after: `L508-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L508-L510) · [Before (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L508-L512)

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

#### 84. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L515-L517` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L513-L514) · [Before (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L515-L517)

```diff
- .HotBarContainer.Touch .SelectedItemName.NoAuraBar {
-   bottom: calc(100% + 3rem + 4px);
-   margin-bottom: 0
+ .StudioMetricsTab .StudioMetricsBannerWarning svg {
+   color: #ffb914
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L520-L524` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L517-L519) · [Before (L520-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L520-L524)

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

#### 86. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L527-L531` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L522-L523) · [Before (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L527-L531)

```diff
- .HudHide-arrows .HotBarContainer.Touch .HotBarArrow,
- .HudHide-bag .HotBarContainer.Touch .TouchInventoryKey.BagKey,
- .HudHide-inventory .HotBarContainer.Touch .TouchInventoryKeys,
- .HudHide-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   visibility: hidden
+ .StudioMetricsTab .StudioMetricsBannerError svg {
+   color: #e34f4f
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L534-L535` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L526-L529) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L534-L535)

```diff
- .HotBarContainer.Touch .TouchInventoryKeys {
-   --shop-key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-shop-scale, 1) + var(--hud-inventory-scale, var(--hud-shop-scale))*0)
+ .StudioMetricsTab .StudioMetricsRangeTabs {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L538-L540` → after: `L532-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L532-L536) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L538-L540)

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

#### 89. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L543-L544` → after: `L539-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L539-L543) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L543-L544)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   --key-scale: var(--shop-key-scale)
+ .StudioMetricsTab .StudioMetricsChartsError {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L547-L548` → after: `L546-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L546-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L546-L548) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L547-L548)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey {
-   --key-scale: calc(var(--hud-inventory-scale, 1)*var(--hud-bag-scale, 1) + var(--hud-inventory-scale, var(--hud-bag-scale))*0)
+ .StudioMetricsTab .StudioMetricsChartsError .svg-inline--fa {
+   color: #ffb914;
+   font-size: 1.5rem
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L551-L553` → after: `L551-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L551-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L551-L556) · [Before (L551-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L551-L553)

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

#### 92. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L556-L557` → after: `L559-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L559-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L559-L563) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L556-L557)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) 0 0 var(--key-tap-growth)
+ .StudioStatsBarChartFilters .StudioStatsBarChartFiltersHint {
+   color: #cfcfcf;
+   flex-basis: 100%;
+   font-size: .8rem;
+   text-align: left
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L560-L561` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L566-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L566-L570) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L560-L561)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey>.UiItemIcon:after {
-   inset: var(--key-tap-growth) var(--key-tap-growth) 0 0
+ .StudioStatsBarChartFilters .StudioStatsBarChartNameFilter {
+   min-width: 0;
+   padding: .4em .6em;
+   text-align: left;
+   width: 9rem
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L564-L565` → after: `L573-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L573-L575) · [Before (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L564-L565)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   transform-origin: 100% 100%
+ .StudioStatsBarChartFilters .Dropdown-root,
+ .StudioStatsBarChartFilters .StudioEventPickerDropdown {
+   min-width: 0
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L568-L570` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L578-L579) · [Before (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L568-L570)

```diff
- .HotBarContainer.Touch .TouchInventoryKey.BagKey,
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey {
-   transform-origin: 0 100%
+ .StudioStatsBarChartFilters .BloxdDropdownControl {
+   padding: .4em 2.5em .4em .6em
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L573-L574` → after: `L582-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L582-L585) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L573-L574)

```diff
- .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey:not(.Hidden)+.BagKey {
-   translate: calc((var(--shop-key-scale) - 1)*clamp(40px, 5.5rem, 52px)) 0
+ .StudioStatsBarChartFilters .BloxdDropdownControl .Dropdown-placeholder {
+   overflow-wrap: anywhere;
+   white-space: normal;
+   width: auto
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L577-L579` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L588-L593) · [Before (L577-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L577-L579)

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

#### 98. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L582-L585` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L596-L598) · [Before (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L582-L585)

```diff
- @media(orientation:portrait) {
-   .HudLocked-inventory .HotBarContainer.Touch:not(.KeysAbove) .TouchInventoryKeys {
-     --locked-ends-width: calc(10*min(max(min(24px, min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1.5rem) - calc(7.8rem + 24px) - (var(--hotbar-ends-width))) / 10)), min(4.75rem, calc(calc(100vw - var(--hud-inset-left) - var(--hud-inset-right) - 1 … [truncated]
-   }
+ .StudioStatsBarChartFilters .BloxdDropdownMenu .Dropdown-option {
+   overflow-wrap: anywhere;
+   white-space: normal
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L588-L589` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L601-L602) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L588-L589)

```diff
- .HudMove-inventory .HotBarContainer.Touch .TouchInventoryKeys {
-   translate: calc(var(--hud-inventory-dx, 0)*100vw) calc(var(--hud-inventory-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsChart.StudioStatsBarChart .StudioStatsChartCanvas {
+   height: auto
```

#### 100. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L592-L593` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L605-L606) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L592-L593)

```diff
- .HudMove-shop .HotBarContainer.Touch .TouchInventoryKey.ShopKey {
-   translate: calc(var(--hud-shop-dx, 0)*100vw) calc(var(--hud-shop-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsChart.StudioStatsBarChart .StudioStatsBarChartScroll {
+   overflow: hidden
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L596-L597` → after: `L609-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L609-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L609-L617) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L596-L597)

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

#### 102. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L600-L601` → after: `L620-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L620-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L620-L625) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L600-L601)

```diff
- .HudMove-bag .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey:not(.Hidden)+.BagKey {
-   translate: calc((var(--shop-key-scale, 1) - 1)*clamp(40px, 5.5rem, 52px) + var(--hud-bag-dx, 0)*100vw) calc(var(--hud-bag-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsChart .StudioStatsChartHeader {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: space-between
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L604-L605` → after: `L628-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L628-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L628-L633) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L604-L605)

```diff
- .HudMove-bag .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey.Hidden+.BagKey {
-   translate: calc(var(--shop-key-scale, 1)*clamp(40px, 5.5rem, 52px) + 6px + var(--hud-bag-dx, 0)*100vw) calc(var(--hud-bag-dy, 0)*var(--hud-viewport-height))
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
+   font-weight: 800;
+   gap: .4rem
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L608-L610` → after: `L636-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L636-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L636-L643) · [Before (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L608-L610)

```diff
- .HotBarContainer.Touch .HotBarArrow,
- .HotBarContainer.Touch .TouchInventoryKey {
-   opacity: var(--hud-key-opacity, 1)
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartHeaderActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   gap: .35rem;
+   justify-content: flex-end;
+   margin-left: auto
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L613-L616` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L646-L647) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L613-L616)

```diff
- .HotBarContainer.Touch .HotBarArrow[data-pressing],
- .HotBarContainer.Touch .TouchInventoryKey[data-pressing] {
-   opacity: 1;
-   transition: none
+ .StudioStatsChart .StudioStatsChartHeader .StudioStatsChartHeaderActions .StudioStatsChartSampleSize {
+   color: #cfcfcf
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L619-L634` → after: `L650-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L650-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L650-L655) · [Before (L619-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L619-L634)

```diff
- @media(min-width:601px), (orientation:landscape) {
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-shop:is(.TouchHotbarHasShop, .TouchHotbarHasBag):not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey {
-     translate: calc(var(--touch-keys-above-shift, 0px)*-1 + var(--hud-shop-dx, 0)*100vw) calc(var(--touch-keys-above-moved-drop, 0px) + var(--hud-shop-dy, 0)*var(--hud-viewport-height))
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-bag:is(.TouchHotbarHasShop, .TouchHotbarHasBag):not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.BagKey {
-     translate: calc(var(--touch-keys-above-shift, 0px)*-1 + var(--hud-bag-dx, 0)*100vw) calc(var(--touch-keys-above-moved-drop, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-bag:is(.TouchHotbarHasShop, .TouchHotbarHasBag):not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey:not(.Hidden)+.BagKey {
-     translate: calc((var(--shop-key-scale, 1) - 1)*clamp(40px, 5.5rem, 52px) - var(--touch-keys-above-shift, 0px) + var(--hud-bag-dx, 0)*100vw) calc(var(--touch-keys-above-moved-drop, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
-   }
- 
-   html.TouchHotbar.TouchHotbarKeysAbove.HudMove-bag:is(.TouchHotbarHasShop, .TouchHotbarHasBag):not(.HudMove-inventory):not(.HudLocked-inventory) .BottomMiddleElements:not(.TouchInventoryOpen) .HotBarContainer.Touch.KeysAbove .TouchInventoryKey.ShopKey.Hidden+.BagKey {
-     translate: calc(var(--shop-key-scale, 1)*clamp(40px, 5.5rem, 52px) + 6px - var(--touch-keys-above-shift, 0px) + var(--hud-bag-dx, 0)*100vw) calc(var(--touch-keys-above-moved-drop, 0px) + var(--hud-bag-dy, 0)*var(--hud-viewport-height))
-   }
+ .StudioStatsChart .StudioStatsChartFilters {
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .8rem;
+   gap: .35rem;
+   justify-content: flex-end
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L637-L683` → after: `L658-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L658-L664) · [Before (L637-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L637-L683)

```diff
- @media(orientation:landscape)and (max-height:500px) {
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).TouchHotbarHasShop .BottomMiddleElements:not(.TouchInventoryOpen) {
-     --hotbar-keys-reach: calc(var(--touch-shop-above-shift, 0px) + clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 8px);
-     padding-top: calc(clamp(40px, 5.5rem, 52px) + 4px)
-   }
- 
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).TouchHotbarHasShop .BottomMiddleElements:not(.TouchInventoryOpen)>.BottomScreenMessage {
-     margin-bottom: clamp(40px, 5.5rem, 52px)
-   }
- 
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).TouchHotbarHasShop .BottomMiddleElements:not(.TouchInventoryOpen) {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px)
-   }
- 
-   html.TouchHotbar:not(.TouchHotbarKeysAbove):not(.HudMove-inventory):not(.HudLocked-inventory).TouchHotbarHasShop .BottomMiddleElements:not(.TouchInventoryOpen).ShopAboveUp {
-     padding-top: calc(clamp(40px, 5.5rem, 52px)*max(1, var(--hud-inventory-scale, 1) * var(--hud-shop-scale, 1)) + 4px + .5rem)
- ... (31 more removed lines; see GitHub link above)
+ .StudioStatsChart .StudioStatsChartPlaceholder {
+   align-items: center;
+   display: flex;
+   font-style: italic;
+   height: var(--studio-chart-height, 14rem);
+   justify-content: center;
+   opacity: .7
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L686-L690` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L667-L668) · [Before (L686-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L686-L690)

```diff
- @keyframes shopKeyGlow {
-   50% {
-     filter: drop-shadow(0 0 .8rem #ffb914);
-     outline: 3px solid #fff
-   }
+ .StudioStatsChart .StudioStatsChartCanvas {
+   height: var(--studio-chart-height, 14rem)
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L693-L702` → after: `L671-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L671-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L671-L676) · [Before (L693-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L693-L702)

```diff
- @keyframes newItemSparkle {
- 
-   0%,
-   to {
-     transform: scale(1)
-   }
- 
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

#### 110. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L705` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L679) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L705)

```diff
- .InvenItem {
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry {
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L715-L717` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L682-L683) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L715-L717)

```diff
-   height: var(--inven-item-dim, 4rem);
-   justify-content: center;
-   width: var(--inven-item-dim, 4rem)
+   gap: .35rem;
+   min-width: 0
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L720-L723` → after: `L686-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L686-L689) · [Before (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L720-L723)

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

#### 113. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L726-L727` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L692-L694) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L726-L727)

```diff
- .InvenItem:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 90%, #fff)
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendSwatch.StudioStatsChartLegendSwatchComparison {
+   background-image: linear-gradient(90deg, currentColor 60%, transparent 0);
+   background-size: .3rem 100%
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L730-L733` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L697-L700) · [Before (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L730-L733)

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

#### 115. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L736-L737` → after: `L703-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L703-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L703-L709) · [Before (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L736-L737)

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

#### 116. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L741-L742` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L713-L714) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L741-L742)

```diff
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):hover {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+   .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove:hover {
+     color: #fff
```

#### 117. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L746-L747` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L718-L719) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L746-L747)

```diff
- .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *).pad-focused {
-   background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+ .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove.pad-focused {
+   color: #fff
```

#### 118. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L751-L752` → after: `L723-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L723-L724) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L751-L752)

```diff
-   .InvenItem.Highlighted:not(.HoverDisabled, :where(html.PadHidesCursor) *):active {
-     background-color: color-mix(in Oklab, var(--InventoryItemColor) 60%, #fff)
+   .StudioStatsChart .StudioStatsChartLegend .StudioStatsChartLegendEntry .StudioStatsChartLegendRemove:active {
+     color: #fff
```

#### 119. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L756-L763` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L728-L731) · [Before (L756-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L756-L763)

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

#### 120. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L766-L770` → after: `L734-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L734-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L734-L736) · [Before (L766-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L766-L770)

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

#### 121. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L773-L775` → after: `L739-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L739-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L739-L742) · [Before (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L773-L775)

```diff
- .InvenItem .InvenItemNewDot:before {
-   background-color: #1a1f2e;
-   inset: 0
+ .StudioStatsChart .StudioStatsChartFooter .StudioStatsChartFooterActions {
+   display: flex;
+   gap: .35rem;
+   margin-left: auto
```

#### 122. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L778-L780` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L745-L747) · [Before (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L778-L780)

```diff
- .InvenItem .InvenItemNewDot:after {
-   background-color: #fff;
-   inset: .13rem
+ .StudioStatsChart .StudioStatsChartMarkerLabel {
+   fill: #a4a4a4;
+   font-size: .7rem
```

#### 123. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L783-L786` → after: `L750-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L750-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L750-L755) · [Before (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L783-L786)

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

#### 124. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L789-L791` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L758-L760) · [Before (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L789-L791)

```diff
- .InvenItem .ItemAmount {
-   font-size: min(max(9px, var(--inven-item-dim, 4rem)*.35), (var(--inven-item-dim, 4rem) - min(5px, max(1px, var(--inven-item-dim, 4rem) - 23px)) - 2px)/(.6*var(--item-amount-chars, 1)));
-   right: min(5px, max(1px, var(--inven-item-dim, 4rem) - 23px))
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipTitle {
+   color: #cfcfcf;
+   font-size: .75rem
```

#### 125. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L794` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L763) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L794)

```diff
- .InvenItem .HotbarItemNumber {
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipValue {
```

#### 126. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L796-L800` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L765) · [Before (L796-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L796-L800)

```diff
-   left: .2rem;
-   line-height: 1.2;
-   pointer-events: none;
-   position: absolute;
-   top: 0
+   font-weight: 800
```

#### 127. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L803-L811` → after: `L768-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L768-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L768-L770) · [Before (L803-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L803-L811)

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

#### 128. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L814` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L773) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L814)

```diff
- .CraftItemFlyAnimation {
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipLine {
```

#### 129. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L817-L823` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L776-L777) · [Before (L817-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L817-L823)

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

#### 130. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L826-L827` → after: `L780-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L780-L783) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L826-L827)

```diff
- .CraftItemFlyAnimation.Waiting {
-   visibility: hidden
+ .StudioStatsChart .StudioStatsChartTooltip .StudioStatsChartTooltipLine .StudioStatsChartTooltipLineSwatch {
+   flex-shrink: 0;
+   height: .5rem;
+   width: .5rem
```

#### 131. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L830-L832` → after: `L786-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L786-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L786-L788) · [Before (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L830-L832)

```diff
- .CraftItemFlyAnimation.Ingredient {
-   transform: translate(-50%, -50%) scale(.8);
-   transition: left var(--fly-duration) ease-in-out, top var(--fly-duration) ease-in-out, transform var(--fly-duration) ease-in, opacity var(--fly-duration) ease-in
+ .StudioSmallIconButton {
+   flex-shrink: 0;
+   font-size: .8rem
```

#### 132. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L835-L837` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L791-L792) · [Before (L835-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L835-L837)

```diff
- .CraftItemFlyAnimation.Ingredient.Arrived {
-   opacity: .6;
-   transform: translate(-50%, -50%) scale(.45)
+ .StudioEventGraph {
+   --studio-chart-height: 24rem
```

#### 133. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L840-L855` → after: `L795-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L795-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L795-L799) · [Before (L840-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L840-L855)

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

#### 134. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L858-L859` → after: `L802-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L802-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L802-L806) · [Before (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L858-L859)

```diff
- .Crosshair.Touch {
-   font-size: max(1.3rem, 18px)
+ .StudioEventGraph .StudioEventFlowCheckbox {
+   align-items: center;
+   display: flex;
+   gap: .35rem;
+   margin-right: auto
```

#### 135. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L862-L863` → after: `L809-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L809-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L809-L813) · [Before (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L862-L863)

```diff
- .GunCrosshairWrapper {
-   transition: opacity .2s
+ .StudioEventGraph .StudioEventFlowCheckbox label {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .35rem
```

#### 136. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L866-L871` → after: `L816-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L816-L820) · [Before (L866-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L866-L871)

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

#### 137. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L874-L885` → after: `L823-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L823-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L823-L829) · [Before (L874-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L874-L885)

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

#### 138. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L888-L889` → after: `L832-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L832-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L832-L834) · [Before (L888-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L888-L889)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlay {
-   background-color: #000;
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg {
+   cursor: grab;
+   display: block;
```

#### 139. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L891-L895` → after: `L836-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L836-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L836-L838) · [Before (L891-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L891-L895)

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

#### 140. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L899-L901` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L842-L843) · [Before (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L899-L901)

```diff
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine1,
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine2 {
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg.StudioEventGraphSvgPanning {
+   cursor: grabbing
```

#### 141. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L904-L910` → after: `L846-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L846-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L846-L849) · [Before (L904-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L904-L910)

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

#### 142. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L913-L919` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L852-L854) · [Before (L913-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L913-L919)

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

#### 143. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L922-L931` → after: `L857-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L857-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L857-L862) · [Before (L922-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L922-L931)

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
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeDraft {
+   fill: none;
+   stroke: #f2f2f2;
+   stroke-width: 2;
+   stroke-dasharray: 6 4;
+   pointer-events: none
```

#### 144. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L934-L935` → after: `L865-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L865-L866) · [Before (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L934-L935)

```diff
- .Crosshair.CrosshairInPreview {
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeDraft.StudioEventGraphEdgeDraftInvalid {
+   stroke: #e34f4f
```

#### 145. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L938-L942` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L869-L870) · [Before (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L938-L942)

```diff
- .CrosshairShapes {
-   inset: 0;
-   pointer-events: none;
-   position: fixed;
-   z-index: 1
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge {
+   opacity: .55
```

#### 146. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L945-L947` → after: `L873-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L873-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L873-L875) · [Before (L945-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L945-L947)

```diff
- .CrosshairShapes.CrosshairInPreview {
-   position: absolute;
-   z-index: auto
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeLine {
+   fill: none;
+   stroke: #2e80ee
```

#### 147. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L950-L954` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L878-L879) · [Before (L950-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L950-L954)

```diff
- .CrosshairShapes .CrosshairPart,
- .CrosshairShapes .CrosshairRing,
- .CrosshairShapes .CrosshairShapesOrigin,
- .CrosshairShapes .CrosshairShapesPress {
-   position: absolute
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeArrow {
+   fill: #2e80ee
```

#### 148. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L957-L959` → after: `L882-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L882-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L882-L885) · [Before (L957-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L957-L959)

```diff
- .CrosshairShapes .CrosshairShapesPress {
-   left: 0;
-   top: 0
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge .StudioEventGraphEdgeHitArea {
+   fill: none;
+   stroke: transparent;
+   pointer-events: stroke
```

#### 149. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L962-L963` → after: `L888-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L888-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L888-L889) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L962-L963)

```diff
- .CrosshairShapes.CrosshairSpreads [data-arm] {
-   transition: left .2s ease-out, top .2s ease-out
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted {
+   opacity: .95
```

#### 150. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L966-L969` → after: `L892-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L892-L893) · [Before (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L966-L969)

```diff
- .CrosshairShapes .CrosshairRing {
-   border-radius: 50%;
-   border-style: solid;
-   box-sizing: border-box
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted .StudioEventGraphEdgeLine {
+   stroke: #ad50e3
```

#### 151. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L972-L980` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L896-L897) · [Before (L972-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L972-L980)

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
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeHighlighted .StudioEventGraphEdgeArrow {
+   fill: #ad50e3
```

#### 152. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L983-L989` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L900-L901) · [Before (L983-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L983-L989)

```diff
- .Chat .ChatIcons {
-   bottom: -.5rem;
-   display: flex;
-   pointer-events: none;
-   position: absolute;
-   transform: translateY(100%);
-   z-index: 1
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgeDimmed {
+   opacity: .15
```

#### 153. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L992-L993` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L904-L905) · [Before (L992-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L992-L993)

```diff
- .HudMove-chat .Chat .ChatIcons {
-   translate: calc(var(--hud-chat-dx, 0)*100vw) calc(var(--hud-chat-dy, 0)*var(--hud-viewport-height))
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdge.StudioEventGraphEdgePending .StudioEventGraphEdgeLine {
+   stroke-dasharray: 4 3
```

#### 154. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L996-L997` → after: `L908-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L908-L911) · [Before (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L996-L997)

```diff
- .HudHide-chat .Chat .ChatIcons {
-   display: none
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel rect {
+   fill: #22283b;
+   stroke: #2e80ee;
+   stroke-width: 1
```

#### 155. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1000-L1015` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L914-L915) · [Before (L1000-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1000-L1015)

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
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel text {
+   fill: #f2f2f2
```

#### 156. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1018-L1023` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L918-L919) · [Before (L1018-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1018-L1023)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatIconWrapper:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelHighlighted rect {
+   stroke: #ad50e3
```

#### 157. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1026-L1028` → after: `L922-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L922-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L922-L923) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1026-L1028)

```diff
- .Chat .ChatIconWrapper .ChatIcon {
-   font-size: max(min(24px, 2rem), 2rem*var(--hud-chat-scale, 1));
-   padding: .5rem .8rem
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelDimmed {
+   opacity: .35
```

#### 158. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1031-L1041` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L926-L927) · [Before (L1031-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1031-L1041)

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
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphEdgeLabel.StudioEventGraphEdgeLabelPending text {
+   opacity: .5
```

#### 159. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1044-L1066` → after: `L930-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L930-L933) · [Before (L1044-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1044-L1066)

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
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode rect {
+   fill: #22283b;
+   stroke: #2e80ee;
+   stroke-width: 1.5
```

#### 160. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1069-L1074` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L936-L937) · [Before (L1069-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1069-L1074)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatInputWrapper .ChatInputChannel {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeName {
+   fill: #f2f2f2
```

#### 161. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1077-L1078` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L940-L942) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1077-L1078)

```diff
- .Chat .ChatInputWrapper .ChatInputChannelGlyph {
-   align-self: center
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeDetail,
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode .StudioEventGraphNodeValue {
+   fill: #cfcfcf
```

#### 162. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1081-L1091` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L945-L946) · [Before (L1081-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1081-L1091)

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
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodePending .StudioEventGraphNodeValue {
+   opacity: .5
```

#### 163. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1094-L1095` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L949-L950) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1094-L1095)

```diff
- .Chat .ChatInputWrapper .ChatInput::placeholder {
-   color: #cfcfcf
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDraftSource rect {
+   stroke: #f2f2f2
```

#### 164. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1098-L1101` → after: `L953-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L953-L955) · [Before (L1098-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1098-L1101)

```diff
- @media(max-width:1200px) {
-   .Chat .ChatInputWrapper .ChatInput {
-     font-size: 2rem
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeOpened rect {
+   stroke: #ffb914;
+   stroke-width: 3
```

#### 165. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1104-L1109` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L958-L960) · [Before (L1104-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1104-L1109)

```diff
- @media(orientation:portrait)and (max-width:600px)and (pointer:coarse) {
-   .Chat .ChatInputWrapper .ChatInput {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeHighlighted rect {
+   fill: #453265;
+   stroke: #ad50e3
```

#### 166. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1112-L1117` → after: `L963-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L963-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L963-L971) · [Before (L1112-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1112-L1117)

```diff
- .FloatingActions {
-   align-items: stretch;
-   background-color: #394980;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDropTarget rect {
+   stroke: #1dd06d
+ }
+ 
+ .StudioEventGraph .StudioEventGraphViewport .StudioEventGraphSvg .StudioEventGraphNode.StudioEventGraphNodeDropTargetInvalid rect {
+   stroke: #e34f4f
+ }
+ 
+ .StudioEventValues {
```

#### 167. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1120-L1123` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L974) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1120-L1123)

```diff
-   height: auto;
-   overflow: hidden;
-   position: fixed;
-   z-index: 3998
+   gap: .75rem
```

#### 168. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1126` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L977) · [Before (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1126)

```diff
- .FloatingActions .FloatingAction {
+ .StudioEventValues .StudioEventValuesHeader {
```

#### 169. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1131-L1155` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L982) · [Before (L1131-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1131-L1155)

```diff
-   padding: .8rem;
-   transition: background-color .1s, color .1s;
-   width: auto
- }
- 
- @media(hover:hover) {
-   .FloatingActions .FloatingAction:hover {
-     background-color: #3c4b68;
-     color: #ffb914;
-     cursor: pointer
-   }
- }
- 
- .FloatingActions .FloatingAction.pad-focused {
-   background-color: #3c4b68;
-   color: #ffb914;
- ... (9 more removed lines; see GitHub link above)
+   justify-content: space-between
```

#### 170. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1158-L1159` → after: `L985-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L985-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L985-L988) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1158-L1159)

```diff
- .FloatingActions .FloatingAction .svg-inline--fa {
-   color: #ffb914
+ .StudioEventValues .StudioEventValuesHeader .StudioEventValuesMeasure {
+   align-items: center;
+   display: flex;
+   gap: .4rem
```

#### 171. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1162-L1171` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L991-L992) · [Before (L1162-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1162-L1171)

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

#### 172. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1174-L1176` → after: `L995-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L995-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L995-L1000) · [Before (L1174-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1174-L1176)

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

#### 173. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1178-L1187` → after: `L1002-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1002-L1006) · [Before (L1178-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1178-L1187)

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

#### 174. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1190-L1192` → after: `L1009-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1009-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1009-L1014) · [Before (L1190-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1190-L1192)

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

#### 175. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1195-L1198` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1017-L1018) · [Before (L1195-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1195-L1198)

```diff
- .ChatMessages.HideScrollbar::-webkit-scrollbar {
-   background-color: transparent;
-   max-width: 12px;
-   width: 1.5vmin
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesWorthALookLabel {
+   color: #cfcfcf
```

#### 176. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1201-L1203` → after: `L1021-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1021-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1021-L1029) · [Before (L1201-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1201-L1203)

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

#### 177. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1207-L1208` → after: `L1033-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1033-L1034) · [Before (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1207-L1208)

```diff
-   .ChatMessages.HideScrollbar:not(.NoScrolling):hover::-webkit-scrollbar-track {
-     box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
+   .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag:hover {
+     background-color: rgba(255, 185, 20, .24)
```

#### 178. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1211-L1214` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1038-L1039) · [Before (L1211-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1211-L1214)

```diff
-   .ChatMessages.HideScrollbar:not(.NoScrolling):hover::-webkit-scrollbar-thumb {
-     background-color: hsla(0, 0%, 95%, .3);
-     box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
-   }
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag.pad-focused {
+   background-color: rgba(255, 185, 20, .24)
```

#### 179. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1217-L1218` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1042-L1045) · [Before (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1217-L1218)

```diff
- .ChatMessages.HideScrollbar:not(.NoScrolling).pad-focused::-webkit-scrollbar-track {
-   box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
+ @media(hover:none) {
+   .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag:active {
+     background-color: rgba(255, 185, 20, .24)
+   }
```

#### 180. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1221-L1223` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1048-L1049) · [Before (L1221-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1221-L1223)

```diff
- .ChatMessages.HideScrollbar:not(.NoScrolling).pad-focused::-webkit-scrollbar-thumb {
-   background-color: hsla(0, 0%, 95%, .3);
-   box-shadow: inset 0 0 6px rgba(0, 0, 0, .3)
+ .StudioEventValues .StudioEventValuesWorthALook .StudioEventValuesFlag.StudioEventValuesFlagSelected {
+   border-color: #ffb914
```

#### 181. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1226-L1233` → after: `L1052-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1052-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1052-L1054) · [Before (L1226-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1226-L1233)

```diff
- .ChatMessages .MessageWrapper {
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: chatMessageAppear;
-   contain: layout;
-   padding: .2rem .4rem;
-   position: relative
+ .StudioEventValues .StudioEventValuesBasis {
+   color: #a4a4a4;
+   font-size: .8rem
```

#### 182. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1236-L1237` → after: `L1057-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1057-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1057-L1061) · [Before (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1236-L1237)

```diff
- .ChatMessages .MessageWrapper.Still {
-   animation: none
+ .StudioEventValues .StudioEventValuesWarnings {
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   margin-top: -.4rem
```

#### 183. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1240-L1241` → after: `L1064-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1064-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1064-L1069) · [Before (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1240-L1241)

```diff
- .ChatMessages .MessageWrapper {
-   border-radius: 0
+ .StudioEventValues .StudioEventValuesWarnings .StudioEventValuesWarning {
+   align-items: baseline;
+   color: #fcd373;
+   display: flex;
+   font-size: .85rem;
+   gap: .5rem
```

#### 184. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1244-L1246` → after: `L1072-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1072-L1073) · [Before (L1244-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1244-L1246)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper {
-   cursor: pointer;
-   transition: background-color .2s
+ .StudioEventValues .StudioEventValuesWarnings .StudioEventValuesWarning .svg-inline--fa {
+   color: #ffb914
```

#### 185. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1249-L1250` → after: `L1076-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1076-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1076-L1080) · [Before (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1249-L1250)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)) {
-   background-color: rgba(34, 40, 59, .6)
+ .StudioEventValues .StudioEventValuesCharts {
+   grid-gap: .75rem;
+   display: grid;
+   gap: .75rem;
+   grid-template-columns: repeat(3, 1fr)
```

#### 186. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1253-L1255` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1083-L1085) · [Before (L1253-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1253-L1255)

```diff
- @media(hover:hover) {
-   .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):hover {
-     background-color: rgba(34, 40, 59, .7)
+ @media(max-width:1280px) {
+   .StudioEventValues .StudioEventValuesCharts {
+     grid-template-columns: repeat(2, 1fr)
```

#### 187. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1259-L1260` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1088-L1090) · [Before (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1259-L1260)

```diff
- .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)).pad-focused {
-   background-color: rgba(34, 40, 59, .7)
+   .StudioEventValues .StudioEventValuesCharts .StudioEventValuesChart:last-child {
+     grid-column: 1/-1
+   }
```

#### 188. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1263-L1265` → after: `L1093-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1093-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1093-L1095) · [Before (L1263-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1263-L1265)

```diff
- @media(hover:none) {
-   .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):active {
-     background-color: rgba(34, 40, 59, .7)
+ @media(max-width:700px) {
+   .StudioEventValues .StudioEventValuesCharts {
+     grid-template-columns: 1fr
```

#### 189. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1269-L1270` → after: `L1099-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1099-L1101) · [Before (L1269-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1269-L1270)

```diff
- .ChatMessages .MessageWrapper:not(.ChatMsgSelectWrapper) {
-   background-color: rgba(49, 12, 0, .5)
+ .StudioEventValues .StudioEventValuesChart {
+   --studio-chart-height: 13rem;
+   min-width: 0
```

#### 190. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1273-L1279` → after: `L1104-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1104-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1104-L1108) · [Before (L1273-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1273-L1279)

```diff
- .ChatMessages .MessageWrapper .ChatMessageBackground {
-   font-size: .7rem;
-   inset: 0;
-   opacity: .6;
-   pointer-events: none;
-   position: absolute;
-   z-index: 0
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesCheckbox {
+   align-items: center;
+   display: flex;
+   gap: .35rem;
+   margin-right: auto
```

#### 191. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1282-L1288` → after: `L1111-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1111-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1111-L1115) · [Before (L1282-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1282-L1288)

```diff
- .ChatMessages .MessageWrapper .ChatMessageBackground:after {
-   background-color: rgba(0, 0, 0, .5);
-   border-radius: inherit;
-   content: "";
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesCheckbox label {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .35rem
```

#### 192. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1291-L1294` → after: `L1118-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1118-L1122) · [Before (L1291-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1291-L1294)

```diff
- .ChatMessages .MessageWrapper .TextFromServer {
-   pointer-events: none;
-   position: relative;
-   z-index: 1
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter {
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   margin-top: auto
```

#### 193. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1297-L1298` → after: `L1125-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1125-L1126) · [Before (L1297-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1297-L1298)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper {
-   color: #fff
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter .StudioEventValuesSwatchLine {
+   background-color: currentColor
```

#### 194. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1301-L1302` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1129-L1131) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1301-L1302)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper {
-   background-color: #22283b
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesFooter .StudioEventValuesChartNote {
+   color: #a4a4a4;
+   font-style: italic
```

#### 195. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1305-L1306` → after: `L1134-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1134-L1137) · [Before (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1305-L1306)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)) {
-   background-color: rgba(34, 40, 59, .85)
+ .StudioEventValues .StudioEventValuesChart .StudioEventValuesReading {
+   color: #f2f2f2;
+   font-size: .85rem;
+   line-height: 1.35
```

#### 196. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1309-L1312` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1140-L1141) · [Before (L1309-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1309-L1312)

```diff
- @media(hover:hover) {
-   .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):hover {
-     background-color: #22283b
-   }
+ .StudioHeatmap {
+   --studio-chart-height: 34rem
```

#### 197. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1315-L1316` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1144-L1145) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1315-L1316)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)).pad-focused {
-   background-color: #22283b
+ .StudioHeatmap.StudioStatsChart {
+   gap: .5rem
```

#### 198. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1319-L1322` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1148-L1149) · [Before (L1319-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1319-L1322)

```diff
- @media(hover:none) {
-   .CodeEditorLight .ChatMessages .MessageWrapper.ChatMsgSelectWrapper:not(:has(.ChatMessageBackground)):active {
-     background-color: #22283b
-   }
+ .StudioHeatmap.StudioHeatmapShowingOverview .StudioStatsChartCanvas {
+   height: auto
```

#### 199. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1325-L1326` → after: `L1152-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1152-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1152-L1156) · [Before (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1325-L1326)

```diff
- .CodeEditorLight .ChatMessages .MessageWrapper:not(.ChatMsgSelectWrapper) {
-   background-color: rgba(49, 12, 0, .85)
+ .StudioHeatmap .StudioHeatmapChip {
+   flex-shrink: 0;
+   font-size: .75rem;
+   gap: .4em;
+   white-space: nowrap
```

#### 200. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1329-L1334` → after: `L1159-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1159-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1159-L1162) · [Before (L1329-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1329-L1334)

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

#### 201. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1337-L1338` → after: `L1165-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1165-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1165-L1168) · [Before (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1337-L1338)

```diff
- .HudMove-quickChat .QuickChat {
-   translate: calc(var(--quick-chat-flip)*-100% + var(--hud-quickChat-dx, 0)*100vw) calc(var(--hud-quickChat-dy, 0)*var(--hud-viewport-height))
+ .StudioHeatmap .StudioHeatmapChipCount {
+   font-feature-settings: "tnum";
+   font-variant-numeric: tabular-nums;
+   opacity: .7
```

#### 202. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1341-L1342` → after: `L1171-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1171-L1175) · [Before (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1341-L1342)

```diff
- .HudHide-quickChat .QuickChat {
-   display: none
+ .StudioHeatmap .StudioHeatmapLayerBar {
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   width: 100%
```

#### 203. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1345-L1361` → after: `L1178-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1178-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1178-L1183) · [Before (L1345-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1345-L1361)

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

#### 204. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1364-L1369` → after: `L1186-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1186-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1186-L1191) · [Before (L1364-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1364-L1369)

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

#### 205. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1372-L1374` → after: `L1194-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1194-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1194-L1198) · [Before (L1372-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1372-L1374)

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

#### 206. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1377-L1378` → after: `L1201-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1201-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1201-L1204) · [Before (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1377-L1378)

```diff
- .QuickChat .QuickChatIconWrapper.Open {
-   color: #ffb914
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore {
+   align-self: stretch;
+   display: flex;
+   position: relative
```

#### 207. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1381-L1391` → after: `L1207-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1207-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1207-L1212) · [Before (L1381-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1381-L1391)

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

#### 208. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1393-L1399` → after: `L1214-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1214-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1214-L1216) · [Before (L1393-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1393-L1399)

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

#### 209. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1402-L1403` → after: `L1219-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1219-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1219-L1220) · [Before (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1402-L1403)

```diff
- .QuickChat .QuickChatPhrase {
-   background: none;
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore .StudioHeatmapMoreSelect {
+   appearance: none;
```

#### 210. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1405` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1222) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1405)

```diff
-   border: none;
+   border: 1px solid #0f0f0f;
```

#### 211. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1407-L1409` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1224-L1225) · [Before (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1407-L1409)

```diff
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #fff;
```

#### 212. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1411-L1422` → after: `L1227-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1227-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1227-L1230) · [Before (L1411-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1411-L1422)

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

#### 213. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1425-L1433` → after: `L1233-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1233-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1233-L1235) · [Before (L1425-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1425-L1433)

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

#### 214. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1436-L1437` → after: `L1238-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1238-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1238-L1240) · [Before (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1436-L1437)

```diff
- .QuickChat .QuickChatPhrase.Waiting {
-   color: #cfcfcf
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapMore .StudioHeatmapMoreSelect option {
+   background-color: #3c4b68;
+   color: #fff
```

#### 215. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1440-L1442` → after: `L1243-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1243-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1243-L1246) · [Before (L1440-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1440-L1442)

```diff
- .RetentionFeaturesWrapper {
-   position: relative;
-   z-index: 6
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine {
+   align-items: center;
+   display: flex;
+   min-height: 1.5rem
```

#### 216. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1445-L1446` → after: `L1249-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1249-L1250) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1445-L1446)

```diff
- .TopScreenCurrencies {
-   color: #fff;
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips {
+   align-items: center;
```

#### 217. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1448-L1453` → after: `L1252-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1252-L1254) · [Before (L1448-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1448-L1453)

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

#### 218. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1456-L1462` → after: `L1257-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1257-L1260) · [Before (L1456-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1456-L1462)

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

#### 219. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1465-L1466` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1263-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1263-L1264) · [Before (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1465-L1466)

```diff
- .TopScreenCurrencyDiv .svg-inline--fa {
-   vertical-align: sub
+ .StudioHeatmap .StudioHeatmapLayerBar .StudioHeatmapLayerLine .StudioHeatmapValueChips .StudioHeatmapValueChipsType:after {
+   content: ":"
```

#### 220. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1469-L1470` → after: `L1267-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1267-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1267-L1272) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1469-L1470)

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

#### 221. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1473-L1482` → after: `L1275-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1275-L1276) · [Before (L1473-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1473-L1482)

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

#### 222. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1485-L1493` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1279-L1280) · [Before (L1485-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1485-L1493)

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

#### 223. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1496-L1502` → after: `L1283-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1283-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1283-L1286) · [Before (L1496-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1496-L1502)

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

#### 224. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1505-L1510` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1289-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1289-L1290) · [Before (L1505-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1505-L1510)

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

#### 225. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1513-L1517` → after: `L1293-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1293-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1293-L1296) · [Before (L1513-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1513-L1517)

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

#### 226. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1520-L1521` → after: `L1299-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1299-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1299-L1317) · [Before (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1520-L1521)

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

#### 227. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1523` → after: `L1319-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1319-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1319-L1324) · [Before (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1523)

```diff
-   transition: transform .2s
+   display: flex;
+   flex-direction: column;
+   min-height: 0;
+   min-width: 0;
+   padding: 0;
+   text-align: left
```

#### 228. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1527-L1528` → after: `L1328-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1328-L1329) · [Before (L1527-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1527-L1528)

```diff
-   .UnselectedHeaderCat:hover {
-     transform: scale(1.1)
+   .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile:hover .StudioHeatmapTileLabel {
+     text-decoration: underline
```

#### 229. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1532-L1533` → after: `L1333-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1333-L1334) · [Before (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1532-L1533)

```diff
- .UnselectedHeaderCat.pad-focused {
-   transform: scale(1.1)
+ .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile.pad-focused .StudioHeatmapTileLabel {
+   text-decoration: underline
```

#### 230. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1537-L1538` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1338-L1339) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1537-L1538)

```diff
-   .UnselectedHeaderCat:active {
-     transform: scale(1.1)
+   .StudioHeatmap .StudioHeatmapOverview .StudioHeatmapTile:active .StudioHeatmapTileLabel {
+     text-decoration: underline
```

#### 231. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1542-L1550` → after: `L1343-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1343-L1344) · [Before (L1542-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1542-L1550)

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

#### 232. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1552-L1556` → after: `L1346-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1346-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1346-L1352) · [Before (L1552-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1552-L1556)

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

#### 233. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1559-L1564` → after: `L1355-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1355-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1355-L1358) · [Before (L1559-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1559-L1564)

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

#### 234. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1567-L1571` → after: `L1361-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1361-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1361-L1365) · [Before (L1567-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1567-L1571)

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

#### 235. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1574` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1368) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1574)

```diff
- .DiscordMenuDiv {
+ .StudioHeatmap .StudioStatsChartCanvas {
```

#### 236. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1578-L1580` → after: `L1372-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1372-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1372-L1382) · [Before (L1578-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1578-L1580)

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

#### 237. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1583-L1585` → after: `L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1385) · [Before (L1583-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1583-L1585)

```diff
- .Task {
-   background-color: #394980;
-   border-radius: 0;
+ .StudioHeatmap .StudioHeatmapExpanded {
```

#### 238. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1587-L1590` → after: `L1387-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1387-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1387-L1390) · [Before (L1587-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1587-L1590)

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

#### 239. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1593-L1594` → after: `L1393-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1393-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1393-L1395) · [Before (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1593-L1594)

```diff
- .Task:last-of-type {
-   margin-bottom: 0
+ .StudioHeatmap .StudioHeatmapExpanded.StudioHeatmapExpandedFullscreen {
+   background-color: #3c4b68;
+   padding: 1rem
```

#### 240. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1597-L1598` → after: `L1398-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1398-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1398-L1405) · [Before (L1597-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1597-L1598)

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

#### 241. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1601-L1603` → after: `L1408-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1408-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1408-L1409) · [Before (L1601-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1601-L1603)

```diff
- .TaskDescDiv {
-   margin-right: .8vmin;
-   width: 60%
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader>:first-child {
+   justify-self: start
```

#### 242. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1606-L1607` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1412) · [Before (L1606-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1606-L1607)

```diff
- .TaskDescDiv,
- .TaskProgress {
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedHeader .StudioHeatmapExpandedName {
```

#### 243. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1609-L1617` → after: `L1414-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1414-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1414-L1417) · [Before (L1609-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1609-L1617)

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

#### 244. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1620-L1628` → after: `L1420-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1420-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1420-L1423) · [Before (L1620-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1620-L1628)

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

#### 245. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1631-L1635` → after: `L1426-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1426-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1426-L1429) · [Before (L1631-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1631-L1635)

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

#### 246. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1638-L1640` → after: `L1432-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1432-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1432-L1439) · [Before (L1638-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1638-L1640)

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

#### 247. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1643-L1648` → after: `L1442-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1442-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1442-L1448) · [Before (L1643-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1643-L1648)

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

#### 248. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1651-L1652` → after: `L1451-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1451-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1451-L1455) · [Before (L1651-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1651-L1652)

```diff
- .TaskProgressText {
-   font-size: 2.3vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapFadeSlider input {
+   accent-color: #ffb914;
+   cursor: pointer;
+   margin: 0;
+   width: 10rem
```

#### 249. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1655` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1458) · [Before (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1655)

```diff
- .ClaimRewardButton {
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedMap .StudioHeatmapExpandedKey .StudioHeatmapPerPositionToggle {
```

#### 250. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1657-L1658` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1460) · [Before (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1657-L1658)

```diff
-   border-radius: 0;
-   box-sizing: border-box;
+   cursor: pointer;
```

#### 251. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1660-L1662` → after: `L1462-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1462-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1462-L1465) · [Before (L1660-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1660-L1662)

```diff
-   font-size: 1.5vmin;
-   justify-content: center;
-   width: 40%
+   font-size: .7rem;
+   gap: .35rem;
+   margin-top: .7rem;
+   pointer-events: auto
```

#### 252. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1665-L1673` → after: `L1468-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1468-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1468-L1471) · [Before (L1665-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1665-L1673)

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

#### 253. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1676-L1683` → after: `L1474-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1474-L1476) · [Before (L1676-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1676-L1683)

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

#### 254. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1686-L1691` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1479-L1480) · [Before (L1686-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1686-L1691)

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

#### 255. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1694` → after: `L1483-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1483-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1483-L1486) · [Before (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1694)

```diff
- .Rewards {
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline {
+   --time-axis-top: 0.5rem;
+   --time-axis-height: 2rem;
+   align-items: center;
```

#### 256. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1696-L1698` → after: `L1488-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1488-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1488-L1491) · [Before (L1696-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1696-L1698)

```diff
-   flex-direction: row;
-   -webkit-user-select: none;
-   user-select: none
+   flex-shrink: 0;
+   font-size: .8rem;
+   gap: .75rem;
+   min-height: var(--time-axis-height)
```

#### 257. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1701-L1702` → after: `L1494-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1494-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1494-L1498) · [Before (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1701-L1702)

```diff
- .Reward {
-   align-items: center;
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedPlay {
+   flex-shrink: 0
+ }
+ 
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedTime {
```

#### 258. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1705-L1707` → after: `L1502-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1502-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1502-L1503) · [Before (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1705-L1707)

```diff
-   font-size: 3vw;
-   justify-content: center;
-   padding: 1vw
+   text-align: right;
+   white-space: nowrap
```

#### 259. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1710-L1715` → after: `L1506-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1506-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1506-L1508) · [Before (L1710-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1710-L1715)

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

#### 260. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1718-L1720` → after: `L1511-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1511-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1511-L1514) · [Before (L1718-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1718-L1720)

```diff
- .RewardIcon {
-   animation: rewardJump .35s ease-out 2 alternate both;
-   position: relative
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapExpandedTimelineStatus {
+   color: #cfcfcf;
+   flex-shrink: 0;
+   white-space: nowrap
```

#### 261. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1723-L1725` → after: `L1517-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1517-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1517-L1525) · [Before (L1723-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1723-L1725)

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

#### 262. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1728-L1731` → after: `L1528-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1528-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1528-L1531) · [Before (L1728-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1728-L1731)

```diff
- @keyframes rewardJump {
-   0% {
-     top: 0
-   }
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack {
+   height: 100%;
+   position: relative
+ }
```

#### 263. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1733-L1735` → after: `L1533-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1533-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1533-L1539) · [Before (L1733-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1733-L1735)

```diff
-   to {
-     top: -300%
-   }
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLine {
+   background-color: #838383;
+   height: 2px;
+   left: 0;
+   position: absolute;
+   right: 0;
+   top: calc(var(--time-axis-top) - 1px)
```

#### 264. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1738-L1740` → after: `L1542-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1542-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1542-L1545) · [Before (L1738-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1738-L1740)

```diff
- .OpenStar {
-   color: #dbc16e;
-   margin-left: 50vw;
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPicked {
+   background-color: #ffb914;
+   height: 4px;
+   min-width: 2px;
```

#### 265. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1742-L1743` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1547) · [Before (L1742-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1742-L1743)

```diff
-   transform: translate(-50%, -50%);
-   transition: bottom .7s ease-out, left .7s ease-out, opacity .65s ease-in 50ms
+   top: calc(var(--time-axis-top) - 2px)
```

#### 266. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1746-L1750` → after: `L1550-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1550-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1550-L1556) · [Before (L1746-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1746-L1750)

```diff
- .LeaderboardSelectors {
-   display: flex;
-   flex-direction: row;
-   font-size: 3vmin;
-   margin: 1.5vmin 1.5vmin 0
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLabel {
+   color: #cfcfcf;
+   font-size: .7rem;
+   position: absolute;
+   top: calc(var(--time-axis-top) + .5rem);
+   transform: translateX(-50%);
+   white-space: nowrap
```

#### 267. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1753-L1754` → after: `L1559-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1559-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1559-L1566) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1753-L1754)

```diff
- .LeaderboardSelect {
-   font-size: 2vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisLabel:before {
+   background-color: #838383;
+   content: "";
+   height: .35rem;
+   left: 50%;
+   position: absolute;
+   top: -.45rem;
+   width: 1px
```

#### 268. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1757-L1758` → after: `L1569-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1569-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1569-L1578) · [Before (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1757-L1758)

```diff
- .LeaderboardSelect+.LeaderboardSelect {
-   margin-left: 1.5vmin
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

#### 269. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1761-L1766` → after: `L1581-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1581-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1581-L1583) · [Before (L1761-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1761-L1766)

```diff
- .SeeTopText {
-   font-size: 2vmin;
-   height: -moz-fit-content;
-   height: fit-content;
-   margin-left: auto;
-   margin-right: 2vmin
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPoint.StudioHeatmapTimeAxisPointIdle {
+   background-color: #22283b;
+   border-color: #ffb914
```

#### 270. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1769-L1773` → after: `L1586-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1586-L1587) · [Before (L1769-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1769-L1773)

```diff
- @media(hover:hover) {
-   .SeeTopText:hover {
-     cursor: pointer;
-     text-decoration: underline
-   }
+ .StudioHeatmap .StudioHeatmapExpanded .StudioHeatmapExpandedTimeline .StudioHeatmapTimeAxis .StudioHeatmapTimeAxisTrack .StudioHeatmapTimeAxisPoint:focus-visible {
+   outline: 2px solid #fff
```

#### 271. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1776-L1778` → after: `L1590-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1590-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1590-L1595) · [Before (L1776-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1776-L1778)

```diff
- .SeeTopText.pad-focused {
-   cursor: pointer;
-   text-decoration: underline
+ .StudioHeatmap .StudioHeatmapLegend {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .75rem;
+   gap: .5rem
```

#### 272. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1781-L1785` → after: `L1598-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1598-L1599) · [Before (L1781-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1781-L1785)

```diff
- @media(hover:none) {
-   .SeeTopText:active {
-     cursor: pointer;
-     text-decoration: underline
-   }
+ .StudioHeatmap .StudioHeatmapLegend .StudioHeatmapLegendInfo {
+   margin-left: auto
```

#### 273. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1788-L1792` → after: `L1602-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1602-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1602-L1606) · [Before (L1788-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1788-L1792)

```diff
- .LBLoginDiv {
-   font-size: 3vmin;
-   margin: auto;
-   padding: 4vmin;
-   text-align: center
+ .StudioHeatmap .StudioHeatmapLegendKey {
+   display: flex;
+   flex-direction: column;
+   gap: .1rem;
+   min-width: 10rem
```

#### 274. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1795-L1797` → after: `L1609-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1609-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1609-L1612) · [Before (L1795-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1795-L1797)

```diff
- .LBLoginInfo {
-   padding-bottom: 3vmin;
-   z-index: 5
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTitle {
+   font-size: .7rem;
+   font-weight: 700;
+   white-space: nowrap
```

#### 275. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1800-L1807` → after: `L1615-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1615-L1616) · [Before (L1800-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1800-L1807)

```diff
- .LBTableWrapper {
-   background-color: #303a59;
-   border-radius: 0;
-   margin: 2vmin 2% 2%;
-   max-height: 41vmin;
-   overflow-y: auto;
-   position: relative;
-   width: 96%
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendGradient {
+   height: .5rem
```

#### 276. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1810-L1816` → after: `L1619-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1619-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1619-L1622) · [Before (L1810-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1810-L1816)

```diff
- .LBTable {
-   border-collapse: collapse;
-   font-size: 2.7vmin;
-   position: relative;
-   text-align: left;
-   width: 100%;
-   z-index: 1
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTicks {
+   font-size: .7rem;
+   height: 1.3em;
+   position: relative
```

#### 277. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1819-L1820` → after: `L1625-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1625-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1625-L1632) · [Before (L1819-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1819-L1820)

```diff
- .LBTableTHead {
-   background-color: #394980
+ .StudioHeatmap .StudioHeatmapLegendKey .StudioHeatmapLegendTicks>span {
+   position: absolute;
+   top: 0;
+   white-space: nowrap
+ }
+ 
+ .StudioHeatmap .StudioHeatmapLegendKey.StudioHeatmapPlayersKey {
+   min-width: 7rem
```

#### 278. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1823-L1824` → after: `L1635-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1635-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1635-L1636) · [Before (L1823-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1823-L1824)

```diff
- .LBTableTH {
-   padding: 1vmin 1vmin 1vmin 2vmin
+ .StudioHeatmap .StudioHeatmapLegendKey.StudioHeatmapPlayersKey .StudioHeatmapLegendGradient {
+   border: 1px solid hsla(0, 0%, 100%, .5)
```

#### 279. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1827-L1828` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1639-L1640) · [Before (L1827-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1827-L1828)

```diff
- .LBTableTD {
-   padding: .5vmin .5vmin .5vmin 2vmin
+ .StudioHeatmap .StudioHeatmapExpandedKey .StudioHeatmapPlayersKey {
+   margin-top: .3rem
```

#### 280. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1831-L1832` → after: `L1643-L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1643-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1643-L1648) · [Before (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1831-L1832)

```diff
- .LBTableTR+.LBTableTR {
-   border-top: 1px solid #0f0f0f
+ .StudioHeatmapMap {
+   --heatmap-axis-band: rgba(0, 0, 0, .35);
+   height: 100%;
+   overflow: hidden;
+   position: relative;
+   width: 100%
```

#### 281. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1835-L1836` → after: `L1651-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1651-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1651-L1657) · [Before (L1835-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1835-L1836)

```diff
- .LBTableTRYou {
-   background-color: #2671d7
+ .StudioHeatmapMap .StudioHeatmapMapCanvas {
+   display: block;
+   left: 0;
+   position: absolute;
+   top: 0;
+   -webkit-user-select: none;
+   user-select: none
```

#### 282. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1839-L1840` → after: `L1660-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1660-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1660-L1662) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1839-L1840)

```diff
- .LBTablePlaceTH {
-   width: 10%
+ .StudioHeatmapMap .StudioHeatmapMapCanvas.StudioHeatmapMapCanvasPannable {
+   cursor: grab;
+   touch-action: none
```

#### 283. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1843-L1844` → after: `L1665-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1665-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1665-L1666) · [Before (L1843-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1843-L1844)

```diff
- .LBTablePlayerTH {
-   width: 50%
+ .StudioHeatmapMap .StudioHeatmapMapCanvas.StudioHeatmapMapCanvasDragging {
+   cursor: grabbing
```

#### 284. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1847-L1848` → after: `L1669-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1669-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1669-L1677) · [Before (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1847-L1848)

```diff
- .LBTableValueTH {
-   width: 40%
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

#### 285. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1851` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1680) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1851)

```diff
- .LoaderContainer {
+ .StudioHeatmapMap .StudioHeatmapMapControls {
```

#### 286. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1854-L1856` → after: `L1684-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1684-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1684-L1686) · [Before (L1854-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1854-L1856)

```diff
-   font-size: 3rem;
-   justify-content: center;
-   padding: 2rem
+   gap: .25rem;
+   position: absolute;
+   right: .5rem
```

#### 287. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1859-L1861` → after: `L1689-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1689-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1689-L1692) · [Before (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1859-L1861)

```diff
- .LBIncreaseWrapper {
-   height: 20vmin;
-   width: 100%
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton {
+   background-color: rgba(26, 31, 46, .9);
+   border-color: hsla(0, 0%, 100%, .35);
+   color: #fff
```

#### 288. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1864-L1869` → after: `L1695-L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1695-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1695-L1698) · [Before (L1864-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1864-L1869)

```diff
- .LBIncreaseDiv {
-   display: flex;
-   margin: auto;
-   padding-top: 7vmin;
-   width: -moz-fit-content;
-   width: fit-content
+ @media(hover:hover) {
+   .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton:hover {
+     border-color: #b6830e
+   }
```

#### 289. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1872-L1879` → after: `L1701-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1701-L1702) · [Before (L1872-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1872-L1879)

```diff
- .TriangleUp {
-   border-bottom: 3vmin solid #07cc00;
-   border-left: 1.5vmin solid transparent;
-   border-right: 1.5vmin solid transparent;
-   height: 0;
-   margin-right: 1.5vmin;
-   margin-top: 1.3vmin;
-   width: 0
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton.pad-focused {
+   border-color: #b6830e
```

#### 290. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1882-L1883` → after: `L1705-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1705-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1705-L1708) · [Before (L1882-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1882-L1883)

```diff
- .LBIncreaseText {
-   font-size: 4vmin
+ @media(hover:none) {
+   .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton:active {
+     border-color: #b6830e
+   }
```

#### 291. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1886-L1894` → after: `L1711-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1711-L1712) · [Before (L1886-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1886-L1894)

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
+ .StudioHeatmapMap .StudioHeatmapMapControls .SecondaryButton.ActiveSecondaryButton {
+   border-color: #ffb914
```

#### 292. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1897-L1902` → after: `L1715-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1715-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1715-L1719) · [Before (L1897-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1897-L1902)

```diff
- .SettingsMenu .SettingsMenuRight {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.25rem;
-   overflow-y: scroll
+ .StudioHeatmapMap .StudioHeatmapMapControls .StudioHeatmapSchematicStatus {
+   background-color: rgba(0, 0, 0, .6);
+   font-size: .75rem;
+   padding: .25rem .5rem;
+   white-space: nowrap
```

#### 293. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1905-L1912` → after: `L1722-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1722-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1722-L1727) · [Before (L1905-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1905-L1912)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   gap: .5rem;
-   max-width: 60rem;
-   padding: 2rem;
+ .StudioAiAskOverride {
+   flex: 0 1 22rem;
+   min-width: 0
+ }
+ 
+ .StudioAiAskOverride .Dropdown-root {
```

#### 294. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1916-L1921` → after: `L1731-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1731-L1732) · [Before (L1916-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1916-L1921)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   opacity: 1;
-   padding: 1rem
+ .StudioAiAskOverride .Dropdown-control {
+   padding-right: 2.5em
```

#### 295. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1924-L1925` → after: `L1735-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1735-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1735-L1738) · [Before (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1924-L1925)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxWarning {
-   border: 1px solid #ffb914
+ .StudioAiAskOverride .Dropdown-placeholder {
+   overflow: hidden;
+   text-overflow: ellipsis;
+   width: auto
```

#### 296. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1928-L1929` → after: `L1741-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1741-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1741-L1745) · [Before (L1928-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1928-L1929)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxFeatured {
-   border-color: #ffb914
+ .StudioAiAnswerText {
+   font-size: 1.1rem;
+   line-height: 1.5;
+   user-select: text;
+   -webkit-user-select: text
```

#### 297. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1932-L1934` → after: `L1748-L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1748-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1748-L1750) · [Before (L1932-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1932-L1934)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxDisabled {
-   opacity: .5;
-   pointer-events: none
+ .StudioAiAnswerText h3,
+ .StudioAiAnswerText h4 {
+   margin: 1rem 0 .25rem
```

#### 298. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1937-L1940` → after: `L1753-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1753-L1754) · [Before (L1937-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1937-L1940)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup {
-   display: flex;
-   flex-direction: column;
-   gap: 0
+ .StudioAiAnswerText h3 {
+   font-size: 1.4rem
```

#### 299. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1943-L1946` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1757-L1758) · [Before (L1943-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1943-L1946)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:first-of-type {
-   border-bottom: none;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
+ .StudioAiAnswerText h4 {
+   font-size: 1.2rem
```

#### 300. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1949-L1952` → after: `L1761-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1761-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1761-L1764) · [Before (L1949-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1949-L1952)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:first-of-type):not(:last-of-type) {
-   border-bottom: none;
-   border-radius: 0;
-   border-top: none
+ .StudioAiAnswerText ol,
+ .StudioAiAnswerText p,
+ .StudioAiAnswerText ul {
+   margin: .4rem 0
```

#### 301. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1955-L1958` → after: `L1767-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1767-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1767-L1769) · [Before (L1955-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1955-L1958)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:last-of-type {
-   border-top: none;
-   border-top-left-radius: 0;
-   border-top-right-radius: 0
+ .StudioAiAnswerText ol,
+ .StudioAiAnswerText ul {
+   padding-left: 1.5rem
```

#### 302. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1961-L1962` → after: `L1772-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1772-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1772-L1775) · [Before (L1961-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1961-L1962)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .VerticalChunkLoadSlider .rangeslider {
-   width: 35%
+ .StudioAiAnswerText code {
+   background-color: #303a59;
+   overflow-wrap: anywhere;
+   padding: 0 .2rem
```

#### 303. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1965-L1971` → after: `L1778-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1778-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1778-L1779) · [Before (L1965-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1965-L1971)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsBoxWarning {
-   background-color: #ffb914;
-   border: 1px solid #ffb914;
-   color: #000;
-   font-size: 1rem;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .StudioAiAnswerText table {
+   border-collapse: collapse
```

#### 304. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1974-L1980` → after: `L1782-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1782-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1782-L1785) · [Before (L1974-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1974-L1980)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightFooter {
-   border-top: 2px solid hsla(0, 0%, 95%, .1);
-   box-sizing: border-box;
-   display: flex;
-   justify-content: flex-end;
-   padding: .5rem 1rem;
-   width: 100%
+ .StudioAiAnswerText table td,
+ .StudioAiAnswerText table th {
+   border: 1px solid #303a59;
+   padding: .2rem .5rem
```

#### 305. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1983-L1984` → after: `L1788-L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1788-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1788-L1790) · [Before (L1983-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1983-L1984)

```diff
- .SettingBoxWithButton {
-   gap: .5rem 1rem
+ .StudioAiAnswerSummary p {
+   font-weight: 700;
+   margin-top: 0
```

#### 306. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1987-L1989` → after: `L1793-L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1793-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1793-L1794) · [Before (L1987-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1987-L1989)

```diff
- .SegmentedSettingRow,
- .SettingBoxWithButton {
-   align-items: center;
+ .StudioAiAnswerText p.StudioAiKidGoingWell {
+   align-items: baseline;
```

#### 307. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1991-L1992` → after: `L1796-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1796-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1796-L1797) · [Before (L1991-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1991-L1992)

```diff
-   flex-wrap: wrap;
-   justify-content: space-between
+   gap: .5rem;
+   margin: .4rem 0 .6rem
```

#### 308. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1995-L1996` → after: `L1800-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1800-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1800-L1802) · [Before (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1995-L1996)

```diff
- .SegmentedSettingRow {
-   gap: .75rem
+ .StudioAiAnswerText p.StudioAiKidGoingWell svg {
+   color: #1dd06d;
+   flex-shrink: 0
```

#### 309. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L1999-L2001` → after: `L1805-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1805-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1805-L1808) · [Before (L1999-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L1999-L2001)

```diff
- .CheckboxContainer {
-   color: #fff;
-   cursor: pointer
+ .StudioAiAnswerSection h3 {
+   align-items: center;
+   display: flex;
+   gap: .5rem
```

#### 310. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2004-L2005` → after: `L1811-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1811-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1811-L1812) · [Before (L2004-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2004-L2005)

```diff
- .CheckboxContainer .CheckboxInputAndText {
-   display: flex
+ .StudioAiAnswerSection-goingWell h3 svg {
+   color: #1dd06d
```

#### 311. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2008-L2011` → after: `L1815-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1815-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1815-L1816) · [Before (L2008-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2008-L2011)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxText {
-   font-size: 1.25rem;
-   margin-left: 1rem;
-   text-align: left
+ .StudioAiAnswerSection-fixFirst h3 svg {
+   color: #fcd373
```

#### 312. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2014-L2018` → after: `L1819-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1819-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1819-L1827) · [Before (L2014-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2014-L2018)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxDescription {
-   color: #cfcfcf;
-   font-size: .9rem;
-   margin-left: 1rem;
-   text-align: left
+ .StudioAiAnswerSection-tryNext h3 svg {
+   color: #85baff
+ }
+ 
+ .StudioAiNextChange {
+   background-color: rgba(57, 73, 128, .4);
+   border: 2px solid rgba(255, 185, 20, .35);
+   margin: .5rem 0 .75rem;
+   padding: .6rem .9rem
```

#### 313. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2021-L2023` → after: `L1830-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1830-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1830-L1835) · [Before (L2021-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2021-L2023)

```diff
- .SettingsTextDiv {
-   font-size: 1.25rem;
-   margin-top: .7rem
+ .StudioAiNextChange h4 {
+   align-items: center;
+   display: flex;
+   font-size: 1.15rem;
+   gap: .5rem;
+   margin: 0 0 .35rem
```

#### 314. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2026-L2027` → after: `L1838-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1838-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1838-L1839) · [Before (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2026-L2027)

```diff
- .SettingsTextInputCircleInfo {
-   margin-left: .7rem
+ .StudioAiNextChange h4 svg {
+   color: #ffb914
```

#### 315. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2030-L2035` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1842-L1843) · [Before (L2030-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2030-L2035)

```diff
- .SettingsTextInput {
-   font-size: 1.1rem;
-   margin-top: 1rem;
-   padding: .8rem;
-   text-align: start;
-   width: 25rem
+ .StudioAiNextChange>:last-child {
+   margin-bottom: 0
```

#### 316. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2038` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1846) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2038)

```diff
- .SliderText {
+ .StudioAiNextChange strong {
```

#### 317. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2042-L2043` → after: `L1850-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1850-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1850-L1856) · [Before (L2042-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2042-L2043)

```diff
- .SettingsSlider {
-   margin: auto
+ .StudioAiNextChangeProgress {
+   border: 1px solid hsla(0, 0%, 95%, .1);
+   color: #cfcfcf;
+   font-size: .9rem;
+   font-weight: 700;
+   margin-left: auto;
+   padding: 0 .6rem
```

#### 318. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2046-L2051` → after: `L1859-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1859-L1861) · [Before (L2046-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2046-L2051)

```diff
- .SliderHeader {
-   align-items: center;
-   display: flex;
-   gap: .75rem;
-   justify-content: space-between;
-   min-height: 2rem
+ .StudioAiNextChangeProgress.StudioAiNextChangeProgressDone {
+   border-color: #1dd06d;
+   color: #1dd06d
```

#### 319. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2054-L2057` → after: `L1864-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1864-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1864-L1866) · [Before (L2054-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2054-L2057)

```diff
- @media(pointer:coarse) {
-   .SliderHeader {
-     min-height: 44px
-   }
+ .StudioAiAnswerText ol.StudioAiNextChangeSteps {
+   list-style: none;
+   padding-left: 0
```

#### 320. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2060-L2061` → after: `L1869-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1869-L1870) · [Before (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2060-L2061)

```diff
- .SliderHeader .SliderText {
-   min-width: 0
+ .StudioAiNextChangeStep {
+   margin: .3rem 0
```

#### 321. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2064-L2066` → after: `L1873-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1873-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1873-L1877) · [Before (L2064-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2064-L2066)

```diff
- .SliderHeader .SecondaryButton {
-   flex-shrink: 0;
-   font-size: 1rem
+ .StudioAiNextChangeStep>label {
+   align-items: flex-start;
+   cursor: pointer;
+   display: flex;
+   gap: .6rem
```

#### 322. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2069-L2074` → after: `L1880-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1880-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1880-L1886) · [Before (L2069-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2069-L2074)

```diff
- @media(pointer:coarse) {
-   .SliderHeader .SecondaryButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioAiNextChangeStep input {
+   accent-color: #1dd06d;
+   cursor: pointer;
+   flex-shrink: 0;
+   height: 1.15rem;
+   margin: .2rem 0 0;
+   width: 1.15rem
```

#### 323. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2077-L2078` → after: `L1889-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1889-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1889-L1891) · [Before (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2077-L2078)

```diff
- .SliderDiv {
-   margin: auto
+ .StudioAiNextChangeStep.StudioAiNextChangeStepDone>label>span {
+   color: #a4a4a4;
+   text-decoration: line-through
```

#### 324. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2081-L2082` → after: `L1894-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1894-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1894-L1900) · [Before (L2081-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2081-L2082)

```diff
- .SliderCapped .rangeslider {
-   background-image: linear-gradient(to right, transparent calc(16px + (100% - 32px)*var(--slider-selectable)), hsla(0, 0%, 51%, .5) calc(16px + (100% - 32px)*var(--slider-selectable)))
+ .StudioAiAnswerText p.StudioAiNextChangeTarget {
+   align-items: baseline;
+   border-top: 1px solid hsla(0, 0%, 95%, .1);
+   display: flex;
+   gap: .6rem;
+   margin-top: .5rem;
+   padding-top: .45rem
```

#### 325. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2085-L2087` → after: `L1903-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1903-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1903-L1905) · [Before (L2085-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2085-L2087)

```diff
- .SettingNote {
-   color: #cfcfcf;
-   font-size: 1rem
+ .StudioAiAnswerText p.StudioAiNextChangeTarget svg {
+   color: #1dd06d;
+   flex-shrink: 0
```

#### 326. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2090-L2091` → after: `L1908-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1908-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1908-L1912) · [Before (L2090-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2090-L2091)

```diff
- .CheckboxContainer .SettingNote {
-   margin-top: .4rem
+ .StudioAiAnswerText p.StudioAiNextChangeThen {
+   align-items: baseline;
+   display: flex;
+   gap: .6rem;
+   margin-top: .5rem
```

#### 327. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2094-L2099` → after: `L1915-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1915-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1915-L1917) · [Before (L2094-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2094-L2099)

```diff
- .rangeslider {
-   background: #1a1f2e;
-   border-radius: 0;
-   margin: 20px 0;
-   position: relative;
-   touch-action: none
+ .StudioAiAnswerText p.StudioAiNextChangeThen svg {
+   color: #85baff;
+   flex-shrink: 0
```

#### 328. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2102-L2106` → after: `L1920-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1920-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1920-L1922) · [Before (L2102-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2102-L2106)

```diff
- .rangeslider,
- .rangeslider .rangeslider__fill {
-   border-radius: 0;
-   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4);
-   display: block
+ .StudioAiNextChange .StudioAiNextChangeCode {
+   background-color: #303a59;
+   margin: .5rem 0
```

#### 329. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2109-L2116` → after: `L1925-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1925-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1925-L1929) · [Before (L2109-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2109-L2116)

```diff
- .rangeslider .rangeslider__handle {
-   background: #f2f2f2;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: 0 1px 3px rgba(0, 0, 0, .4), 0 -1px 3px rgba(0, 0, 0, .4);
-   cursor: pointer;
-   display: inline-block;
-   position: absolute
+ .StudioAiNextChange .StudioAiNextChangeCode .StudioAiTrackLineHeader>span {
+   align-items: center;
+   color: #cfcfcf;
+   display: inline-flex;
+   gap: .4rem
```

#### 330. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2119-L2124` → after: `L1932-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1932-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1932-L1933) · [Before (L2119-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2119-L2124)

```diff
- @media(pointer:coarse) {
-   .rangeslider .rangeslider__handle:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioAiNextChange .StudioAiNextChangeCode pre {
+   font-size: 1.05em
```

#### 331. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2127-L2128` → after: `L1936-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1936-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1936-L1940) · [Before (L2127-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2127-L2128)

```diff
- .rangeslider .rangeslider__handle .rangeslider__active {
-   opacity: 1
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck,
+ .StudioAiAnswerText p.StudioAiNextChangeWhere {
+   font-size: .95em;
+   margin: .4rem 0 0;
+   overflow-wrap: anywhere
```

#### 332. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2131-L2142` → after: `L1943-L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1943-L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1943-L1944) · [Before (L2131-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2131-L2142)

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
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck {
+   color: #fcd373
```

#### 333. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2145-L2148` → after: `L1947-L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1947-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1947-L1948) · [Before (L2145-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2145-L2148)

```diff
- .rangeslider .rangeslider__handle-tooltip span {
-   display: inline-block;
-   line-height: 100%;
-   margin-top: 12px
+ .StudioAiAnswerText p.StudioAiNextChangeCodeCheck.StudioAiNextChangeCodeAdd {
+   color: inherit
```

#### 334. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2151-L2155` → after: `L1951-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1951-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1951-L1953) · [Before (L2151-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2151-L2155)

```diff
- .rangeslider .rangeslider__handle-tooltip:after {
-   content: " ";
-   height: 0;
-   position: absolute;
-   width: 0
+ .StudioAiNextChangeCode p.StudioAiNextChangeWhere {
+   border-top: 1px dashed hsla(0, 0%, 95%, .1);
+   padding-top: .35rem
```

#### 335. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2158-L2159` → after: `L1956-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1956-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1956-L1958) · [Before (L2158-L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2158-L2159)

```diff
- .rangeslider-horizontal {
-   height: 12px
+ .StudioAiNextChangeTitle {
+   color: #fff;
+   font-weight: 700
```

#### 336. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2162-L2165` → after: `L1961-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1961-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1961-L1964) · [Before (L2162-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2162-L2165)

```diff
- .rangeslider-horizontal .rangeslider__fill {
-   background-color: #2e80ee;
-   height: 100%;
-   top: 0
+ .StudioAiNextChangeBasis {
+   color: #cfcfcf;
+   font-size: .9rem;
+   white-space: normal
```

#### 337. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2168-L2172` → after: `L1967-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1967-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1967-L1970) · [Before (L2168-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2168-L2172)

```diff
- .rangeslider-horizontal .rangeslider__handle {
-   height: 30px;
-   top: 50%;
-   transform: translate3d(-50%, -50%, 0);
-   width: 30px
+ .StudioAiCheckPlan {
+   border: 1px dashed hsla(0, 0%, 95%, .1);
+   margin-top: .5rem;
+   padding: .45rem .75rem
```

#### 338. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2175-L2184` → after: `L1973-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1973-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1973-L1975) · [Before (L2175-L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2175-L2184)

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
+ .StudioAiCheckPlan p {
+   margin: .2rem 0 0;
+   overflow-wrap: anywhere
```

#### 339. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2187-L2188` → after: `L1978-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1978-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1978-L1983) · [Before (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2187-L2188)

```diff
- .rangeslider-horizontal .rangeslider__handle-tooltip {
-   top: -55px
+ .StudioAiCheckPlan p.StudioAiCheckPlanTitle {
+   align-items: center;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   margin: 0
```

#### 340. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2191-L2197` → after: `L1986-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1986-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1986-L1987) · [Before (L2191-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2191-L2197)

```diff
- .rangeslider-horizontal .rangeslider__handle-tooltip:after {
-   border-left: 8px solid transparent;
-   border-right: 8px solid transparent;
-   border-top: 8px solid #394980;
-   bottom: -8px;
-   left: 50%;
-   transform: translate3d(-50%, 0, 0)
+ .StudioAiCheckPlan p.StudioAiCheckPlanTitle svg {
+   color: #1dd06d
```

#### 341. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2200-L2204` → after: `L1990-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1990-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1990-L1992) · [Before (L2200-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2200-L2204)

```diff
- .rangeslider-vertical {
-   background-color: transparent;
-   height: 150px;
-   margin: 20px auto;
-   max-width: 10px
+ .StudioAiCheckPlan p.StudioAiCheckPlanOneLine {
+   align-items: baseline;
+   font-weight: inherit
```

#### 342. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2207-L2209` → after: `L1995-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1995-L1996) · [Before (L2207-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2207-L2209)

```diff
- .rangeslider-vertical .rangeslider__fill,
- .rangeslider-vertical .rangeslider__handle {
-   position: absolute
+ .StudioAiCheckPlan p.StudioAiCheckPlanOneLine svg {
+   flex-shrink: 0
```

#### 343. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2212-L2216` → after: `L1999-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L1999-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L1999-L2001) · [Before (L2212-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2212-L2216)

```diff
- .rangeslider-vertical .rangeslider__fill {
-   background-color: #2e80ee;
-   bottom: 0;
-   box-shadow: none;
-   width: 100%
+ .StudioAiCheckPlan p.StudioAiCheckPlanUndo {
+   color: #cfcfcf;
+   font-size: .95em
```

#### 344. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2219-L2223` → after: `L2004-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2004-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2004-L2008) · [Before (L2219-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2219-L2223)

```diff
- .rangeslider-vertical .rangeslider__handle {
-   box-shadow: none;
-   height: 10px;
-   left: -10px;
-   width: 30px
+ .StudioAiAnswerText .StudioAiDataFacts {
+   background-color: rgba(57, 73, 128, .4);
+   border-left: .3rem solid #85baff;
+   margin: .6rem 0;
+   padding: .45rem .75rem
```

#### 345. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2226-L2229` → after: `L2011-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2011-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2011-L2016) · [Before (L2226-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2226-L2229)

```diff
- .rangeslider-vertical .rangeslider__handle-tooltip {
-   left: -100%;
-   top: 50%;
-   transform: translate3d(-50%, -50%, 0)
+ .StudioAiAnswerText .StudioAiDataFacts p.StudioAiDataFactsTitle {
+   align-items: center;
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   margin: 0
```

#### 346. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2232-L2237` → after: `L2019-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2019-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2019-L2020) · [Before (L2232-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2232-L2237)

```diff
- .rangeslider-vertical .rangeslider__handle-tooltip:after {
-   border-bottom: 8px solid transparent;
-   border-left: 8px solid #394980;
-   border-top: 8px solid transparent;
-   left: 100%;
-   top: 12px
+ .StudioAiAnswerText .StudioAiDataFacts p.StudioAiDataFactsTitle svg {
+   color: #85baff
```

#### 347. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2240-L2241` → after: `L2023-L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2023-L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2023-L2024) · [Before (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2240-L2241)

```diff
- .rangeslider-reverse.rangeslider-horizontal .rangeslider__fill {
-   right: 0
+ .StudioAiAnswerText .StudioAiDataFacts ul {
+   margin: .2rem 0 0
```

#### 348. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2244-L2246` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2027-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2027-L2028) · [Before (L2244-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2244-L2246)

```diff
- .rangeslider-reverse.rangeslider-vertical .rangeslider__fill {
-   bottom: inherit;
-   top: 0
+ .StudioAiAnswerText .StudioAiDataFacts li {
+   overflow-wrap: anywhere
```

#### 349. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2249-L2250` → after: `L2031-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2031-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2031-L2033) · [Before (L2249-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2249-L2250)

```diff
- .rangeslider__labels {
-   position: relative
+ .StudioAiAnswerText .StudioAiDataFacts li.StudioAiHardestSteps ol {
+   margin: .1rem 0 0;
+   padding-left: 1.4rem
```

#### 350. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2253-L2261` → after: `L2036-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2036-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2036-L2039) · [Before (L2253-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2253-L2261)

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
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiAlsoInData {
+   background-color: transparent;
+   border-left-color: hsla(0, 0%, 95%, .1);
+   margin-top: -.3rem
```

#### 351. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2264-L2266` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2042-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2042-L2043) · [Before (L2264-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2264-L2266)

```diff
- .rangeslider-vertical .rangeslider__labels .rangeslider__label-item {
-   position: absolute;
-   transform: translate3d(0, -50%, 0)
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiAlsoInData p.StudioAiDataFactsTitle svg {
+   color: #cfcfcf
```

#### 352. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2269-L2278` → after: `L2046-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2046-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2046-L2048) · [Before (L2269-L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2269-L2278)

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
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents {
+   background-color: transparent;
+   border-left-color: hsla(0, 0%, 95%, .1)
```

#### 353. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2281` → after: `L2051-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2051-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2051-L2052) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2281)

```diff
- .rangeslider__labels .rangeslider__label-item {
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle {
+   align-items: center;
```

#### 354. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2283-L2287` → after: `L2054-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2054-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2054-L2057) · [Before (L2283-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2283-L2287)

```diff
-   display: inline-block;
-   font-size: 14px;
-   position: absolute;
-   top: 10px;
-   transform: translate3d(-50%, 0, 0)
+   display: flex;
+   font-weight: 700;
+   gap: .5rem;
+   list-style: none
```

#### 355. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2290-L2293` → after: `L2060-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2060-L2061) · [Before (L2290-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2290-L2293)

```diff
- .AlternativeDomainsTitle {
-   color: #f2f2f2;
-   font-size: 1.4rem;
-   margin-bottom: 1rem
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle::-webkit-details-marker {
+   display: none
```

#### 356. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2296-L2299` → after: `L2064-L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2064-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2064-L2065) · [Before (L2296-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2296-L2299)

```diff
- .AlternativeDomainsList {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .75rem
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle svg {
+   color: #cfcfcf
```

#### 357. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2302-L2305` → after: `L2068-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2068-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2068-L2070) · [Before (L2302-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2302-L2305)

```diff
- @media(forced-colors:active) {
-   .rangeslider {
-     border: 1px solid CanvasText
-   }
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents>summary.StudioAiDataFactsTitle svg.StudioAiYourEventsCaret {
+   transition: transform .15s
+ }
```

#### 358. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2307-L2310` → after: `L2072-L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2072-L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2072-L2075) · [Before (L2307-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2307-L2310)

```diff
-   .rangeslider .rangeslider__fill {
-     background-color: Highlight;
-     forced-color-adjust: none
-   }
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents p.StudioAiYourEventsHint {
+   color: #cfcfcf;
+   margin: .2rem 0 0
+ }
```

#### 359. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2312-L2316` → after: `L2077-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2077-L2078) · [Before (L2312-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2312-L2316)

```diff
-   .rangeslider .rangeslider__handle {
-     background: ButtonText;
-     border-color: Canvas;
-     forced-color-adjust: none
-   }
+ .StudioAiAnswerText .StudioAiDataFacts.StudioAiYourEvents[open]>summary svg.StudioAiYourEventsCaret {
+   transform: rotate(90deg)
```

#### 360. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2319-L2320` → after: `L2081-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2081-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2081-L2085) · [Before (L2319-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2319-L2320)

```diff
- .GameBackgroundScreen.InviteLinkBoxBackgroundScreen {
-   z-index: 7
+ .StudioAiAnswerText .StudioAiMeasureFirst {
+   background-color: rgba(57, 73, 128, .4);
+   border-left: .3rem solid #fcd373;
+   margin: .6rem 0;
+   padding: .45rem .75rem
```

#### 361. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2323-L2333` → after: `L2088-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2088-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2088-L2089) · [Before (L2323-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2323-L2333)

```diff
- .InviteLinkBox {
-   align-items: center;
-   background-color: #22283b;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   display: flex;
-   flex-direction: column;
-   font-size: 1.25rem;
-   max-width: 75vw;
-   padding: 2rem
+ .StudioAiAnswerText .StudioAiMeasureFirst p {
+   margin: .2rem 0 0
```

#### 362. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2336-L2338` → after: `L2092-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2092-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2092-L2096) · [Before (L2336-L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2336-L2338)

```diff
- .InviteLinkBoxHeader {
-   font-size: 2rem;
-   margin-bottom: 2.5rem
+ .StudioAiAnswerText .StudioAiMeasureFirst p.StudioAiMeasureFirstTitle {
+   align-items: baseline;
+   display: flex;
+   gap: .5rem;
+   margin: 0
```

#### 363. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2341-L2344` → after: `L2099-L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2099-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2099-L2100) · [Before (L2341-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2341-L2344)

```diff
- .InviteLinkBoxDescription {
-   font-size: 1.25rem;
-   line-height: 1.5em;
-   text-align: center
+ .StudioAiAnswerText .StudioAiMeasureFirst p.StudioAiMeasureFirstTitle svg {
+   color: #fcd373
```

#### 364. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2347-L2349` → after: `L2103-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2103-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2103-L2104) · [Before (L2347-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2347-L2349)

```diff
- .InviteLinkBoxSubheader {
-   font-size: 1.75rem;
-   margin-bottom: .75rem
+ .StudioAiAnswerText .StudioAiMeasureFirst p.StudioAiMeasureFirstHint {
+   color: #cfcfcf
```

#### 365. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2352` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2107) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2352)

```diff
- .CopyTextRow {
+ .StudioAiAnswerText .StudioAiMeasureFirst>details>summary {
```

#### 366. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2355-L2356` → after: `L2111-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2111-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2111-L2114) · [Before (L2355-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2355-L2356)

```diff
-   flex-direction: row;
-   max-width: 100%
+   font-weight: 700;
+   gap: .5rem;
+   list-style: none;
+   margin-top: .3rem
```

#### 367. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2359-L2371` → after: `L2117-L2118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2117-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2117-L2118) · [Before (L2359-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2359-L2371)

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
+ .StudioAiAnswerText .StudioAiMeasureFirst>details>summary::-webkit-details-marker {
+   display: none
```

#### 368. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2374-L2375` → after: `L2121-L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2121-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2121-L2123) · [Before (L2374-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2374-L2375)

```diff
- .CopyTextRow .CopyTextRowButton {
-   flex-shrink: 0
+ .StudioAiAnswerText .StudioAiMeasureFirst>details>summary svg.StudioAiMeasureFirstCaret {
+   color: #cfcfcf;
+   transition: transform .15s
```

#### 369. `bundles/preprod.bloxd.io/chunks/css/110.css` (Changed code · before: `L2378-L2383` → after: `L2126-L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9eR2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-1d1dfe95473a5eb865ec80b431137723a2acae9f6e0b310689d2eee1b1a49f9e) · [After (L2126-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/css/110.css#L2126-L2127) · [Before (L2378-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/css/110.css#L2378-L2383)

```diff
- @media(pointer:coarse) {
-   .CopyTextRow .CopyTextRowButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioAiAnswerText .StudioAiMeasureFirst>details[open]>summary svg.StudioAiMeasureFirstCaret {
+   transform: rotate(90deg)
```
