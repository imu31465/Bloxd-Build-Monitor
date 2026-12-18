# Changed — Bundle Modifications Report (Part 002 / 133)

- **Updated at**: `2026-12-19T01:24 JST`
- **Part**: `2 / 133` (**395** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/266.css` (kq0h7.48001e13 → wnn0nb.b9159c50 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/266.css` (460 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad)

#### 357. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2057-L2058` → after: `L9462-L9468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9462-L9468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9462-L9468) · [Before (L2057-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2057-L2058)

```diff
- .PromptGenericPopup.WinterGameJamPopup {
-   max-width: min(32rem, 85vw)
+ @media(orientation:landscape)and (max-width:700px) {
+   .SeasonPassTrack .SeasonPassTrackScroller {
+     border-left: var(--menuBleed-left, 0) solid transparent;
+     border-right: var(--menuBleed-right, 0) solid transparent;
+     margin-left: calc(var(--menuBleed-left, 0px)*-1);
+     margin-right: calc(var(--menuBleed-right, 0px)*-1)
+   }
```

#### 358. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2061-L2062` → after: `L9471-L9472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9471-L9472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9471-L9472) · [Before (L2061-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2061-L2062)

```diff
- .PromptGenericPopup.WinterGameJamPopup .WinterGameJamDescription {
-   text-wrap: balance;
+ .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
+   align-items: center;
```

#### 359. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2064-L2065` → after: `L9474-L9475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9474-L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9474-L9475) · [Before (L2064-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2064-L2065)

```diff
-   flex-direction: column;
-   gap: .6rem
+   flex: none;
+   padding-left: 1rem
```

#### 360. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2068-L2069` → after: `L9478-L9482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9478-L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9478-L9482) · [Before (L2068-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2068-L2069)

```diff
- .PromptGenericPopup.WinterGameJamPopup .WinterGameJamDescription p {
-   margin: 0
+ .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll .SeasonPassTrackUnlockAllLabel {
+   align-items: center;
+   display: flex;
+   gap: .4rem;
+   white-space: nowrap
```

#### 361. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2072-L2076` → after: `L9485-L9489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9485-L9489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9485-L9489) · [Before (L2072-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2072-L2076)

```diff
- .PanelPromptInputRow {
-   align-items: stretch;
-   background-color: #181825;
-   border-top: 1px solid #313244;
-   display: flex
+ @media(orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
+     justify-content: center;
+     padding: 1rem 0 0
+   }
```

#### 362. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2079-L2089` → after: `L9492-L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9492-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9492-L9493) · [Before (L2079-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2079-L2089)

```diff
- .PanelPromptInputRow .PanelPromptInput {
-   background: transparent;
-   border: none;
-   border-radius: 0;
-   color: #cdd6f4;
-   flex: 1 1;
-   font: inherit;
-   min-width: 0;
-   outline: none;
-   padding: .75rem .9rem;
-   resize: none
+ .SeasonGifting .SeasonGiftingExplainer {
+   gap: .9rem
```

#### 363. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2092-L2093` → after: `L9496-L9499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9496-L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9496-L9499) · [Before (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2092-L2093)

```diff
- .PanelPromptInputRow .PanelPromptInput::placeholder {
-   color: #a6adc8
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow {
+   align-items: center;
+   display: flex;
+   gap: .5rem
```

#### 364. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2096` → after: `L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9502) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2096)

```diff
- .PanelPromptInputRow .PanelPromptSend {
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow .SeasonGiftingExplainerInfo {
```

#### 365. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2098-L2102` → after: `L9504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9504) · [Before (L2098-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2098-L2102)

```diff
-   font-size: 1.3rem
- }
- 
- .PanelPromptInputRow .PanelPromptSend .ButtonBody {
-   padding: 0 .9rem
+   font-size: 1.2rem
```

#### 366. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2105-L2119` → after: `L9507-L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9507-L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9507-L9511) · [Before (L2105-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2105-L2119)

```diff
- .PanelPromptInputRow .PanelPromptSend .svg-inline--fa {
-   transform: rotate(90deg)
- }
- 
- .CodeEditorLight .PanelPromptInputRow {
-   background-color: #e6e9ef;
-   border-top-color: #ccd0da
- }
- 
- .CodeEditorLight .PanelPromptInputRow .PanelPromptInput {
-   color: #4c4f69
- }
- 
- .CodeEditorLight .PanelPromptInputRow .PanelPromptInput::placeholder {
-   color: #6c6f85
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerText {
+   color: #d2d2d2;
+   font-size: .9rem;
+   line-height: 1.4;
+   margin: .4rem 0 0
```

#### 367. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2122-L2124` → after: `L9514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9514) · [Before (L2122-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2122-L2124)

```diff
- .CodeEditorChatPanel {
-   background-color: #1e1e2e;
-   color: #cdd6f4;
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrizes {
```

#### 368. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2127-L2130` → after: `L9517-L9525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9517-L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9517-L9525) · [Before (L2127-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2127-L2130)

```diff
-   font-size: 1rem;
-   min-height: 0;
-   overflow-wrap: break-word;
-   word-break: break-word
+   gap: .3rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerDivider {
+   background-color: hsla(0, 0%, 96%, .1);
+   border: none;
+   height: 2px;
+   margin: .3rem 0;
+   width: 100%
```

#### 369. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2133` → after: `L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9528) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2133)

```diff
- .CodeEditorChatPanel .CodeEditorChatHeader {
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize {
```

#### 370. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2135-L2136` → after: `L9530-L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9530-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9530-L9533) · [Before (L2135-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2135-L2136)

```diff
-   background-color: #181825;
-   border-bottom: 1px solid #313244;
+   background: none;
+   background-color: #3c4b68;
+   border: 2px solid transparent;
+   box-sizing: content-box;
```

#### 371. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2140-L2142` → after: `L9540-L9547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9540-L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9540-L9547) · [Before (L2140-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2140-L2142)

```diff
-   min-height: var(--panelHeaderHeight);
-   padding: .6rem .8rem;
-   padding-right: calc(.8rem + var(--panelCloseGap) + var(--panelCloseWidth))
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   min-height: 2.75rem;
+   padding: .25rem .6rem;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
```

#### 372. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2145-L2147` → after: `L9550-L9553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9550-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9550-L9553) · [Before (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2145-L2147)

```diff
- .CodeEditorChatPanel .CodeEditorChatHeader .CodeEditorChatTitle {
-   font-size: 1.1rem;
-   font-weight: 700
+ @media(hover:hover) {
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize:hover {
+     background-color: #394980
+   }
```

#### 373. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2150-L2156` → after: `L9556-L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9556-L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9556-L9557) · [Before (L2150-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2150-L2156)

```diff
- .CodeEditorChatPanel .CodeEditorChatMessages {
-   flex: 0 1 auto;
-   margin-right: calc(var(--handleWidth) - 2px);
-   min-height: 0;
-   padding: .6rem;
-   user-select: text;
-   -webkit-user-select: text
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize.pad-focused {
+   background-color: #394980
```

#### 374. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2159-L2162` → after: `L9560-L9563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9560-L9563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9560-L9563) · [Before (L2159-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2159-L2162)

```diff
- .CodeEditorChatPanel .CodeEditorChatEmpty {
-   color: #a6adc8;
-   flex: 1 1;
-   padding: .8rem
+ @media(hover:none) {
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize:active {
+     background-color: #394980
+   }
```

#### 375. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2165-L2168` → after: `L9566-L9567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9566-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9566-L9567) · [Before (L2165-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2165-L2168)

```diff
- .CodeEditorChatPanel .PanelPromptInputRow {
-   margin-top: auto;
-   user-select: text;
-   -webkit-user-select: text
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize.SeasonGiftingExplainerPrizeUltra {
+   border-color: #f18383
```

#### 376. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2171` → after: `L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9570) · [Before (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2171)

```diff
- .CodeEditorChatPanel .CodeEditorChatChannel {
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerThumb {
```

#### 377. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2173-L2175` → after: `L9572-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9572-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9572-L9573) · [Before (L2173-L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2173-L2175)

```diff
-   border: none;
-   color: #fff;
-   cursor: pointer;
+   background-color: #171d33;
+   color: #ffb914;
```

#### 378. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2178-L2179` → after: `L9576-L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9576-L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9576-L9577) · [Before (L2178-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2178-L2179)

```diff
-   font: inherit;
-   font-weight: 700;
+   font-size: 1.3rem;
+   height: 2.2rem;
```

#### 379. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2181-L2183` → after: `L9579-L9580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9579-L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9579-L9580) · [Before (L2181-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2181-L2183)

```diff
-   margin: .5rem 0 .5rem .6rem;
-   min-width: 2.5rem;
-   padding: 0 .5rem
+   overflow: hidden;
+   width: 2.2rem
```

#### 380. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2186-L2188` → after: `L9583-L9586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9583-L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9583-L9586) · [Before (L2186-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2186-L2188)

```diff
- .CodeEditorLight .CodeEditorChatPanel {
-   background-color: #eff1f5;
-   color: #4c4f69
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerThumb img {
+   image-rendering: pixelated;
+   max-height: 100%;
+   max-width: 100%
```

#### 381. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2191-L2193` → after: `L9589-L9596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9589-L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9589-L9596) · [Before (L2191-L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2191-L2193)

```diff
- .CodeEditorLight .CodeEditorChatPanel .CodeEditorChatHeader {
-   background-color: #e6e9ef;
-   border-bottom-color: #ccd0da
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerPrizeName {
+   flex: 1 1;
+   font-size: .9rem;
+   font-weight: 800;
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 382. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2196-L2197` → after: `L9599-L9602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9599-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9599-L9602) · [Before (L2196-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2196-L2197)

```diff
- .CodeEditorLight .CodeEditorChatPanel .CodeEditorChatEmpty {
-   color: #6c6f85
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerEarnedBy {
+   flex-shrink: 0;
+   font-size: .85rem;
+   font-weight: 800
```

#### 383. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2200-L2203` → after: `L9605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9605) · [Before (L2200-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2200-L2203)

```diff
- .WorldPanel {
-   color: #cdd6f4;
-   display: flex;
-   flex-direction: column;
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerCta {
```

#### 384. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2205` → after: `L9607-L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9607-L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9607-L9608) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2205)

```diff
-   min-height: 0
+   margin-top: auto;
+   min-height: 2.75rem
```

#### 385. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2208-L2217` → after: `L9611-L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9611-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9611-L9612) · [Before (L2208-L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2208-L2217)

```diff
- .WorldPanel .WorldPanelHeader {
-   align-items: center;
-   background-color: #181825;
-   border-bottom: 1px solid #313244;
-   box-sizing: border-box;
-   display: flex;
-   gap: .6rem;
-   min-height: var(--panelHeaderHeight);
-   padding: .6rem .8rem;
-   padding-right: calc(.8rem + var(--panelCloseGap) + var(--panelCloseWidth))
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerCta.SeasonGiftingExplainerTierGift {
+   margin-top: 0
```

#### 386. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2220-L2223` → after: `L9615-L9618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9615-L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9615-L9618) · [Before (L2220-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2220-L2223)

```diff
- .WorldPanel .WorldPanelHeader .WorldPanelTitle {
-   font-size: 1.1rem;
-   font-weight: 700
- }
+ @media(max-width:900px) {
+   .SeasonGifting .SeasonGiftingExplainer {
+     gap: .6rem
+   }
```

#### 387. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2225-L2227` → after: `L9620-L9626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9620-L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9620-L9626) · [Before (L2225-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2225-L2227)

```diff
- .WorldPanel .WorldPanelHeader {
-   flex-wrap: wrap
- }
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrizes {
+     grid-gap: .4rem;
+     display: grid;
+     gap: .4rem;
+     grid-auto-columns: minmax(0, 1fr);
+     grid-auto-flow: column
+   }
```

#### 388. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2229-L2231` → after: `L9628-L9630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9628-L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9628-L9630) · [Before (L2229-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2229-L2231)

```diff
- .WorldPanel .WorldPanelHeader .WorldPanelTitle {
-   flex: 1 1
- }
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerDivider {
+     display: none
+   }
```

#### 389. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2233-L2235` → after: `L9632-L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9632-L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9632-L9636) · [Before (L2233-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2233-L2235)

```diff
- .WorldPanel .WorldPanelHeader .WorldPanelButton {
-   font-size: 1rem
- }
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize {
+     flex-direction: column;
+     gap: .2rem;
+     padding: .35rem .2rem
+   }
```

#### 390. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2237-L2242` → after: `L9638-L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9638-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9638-L9649) · [Before (L2237-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2237-L2242)

```diff
- .WorldPanel .WorldPanelHeader .WorldPanelButton .ButtonBody {
-   align-items: center;
-   display: flex;
-   gap: .35rem;
-   line-height: 1;
-   padding: .3rem .7rem
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerThumb {
+     height: 2.6rem;
+     width: 2.6rem
+   }
+ 
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerPrizeName {
+     display: none
+   }
+ 
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerEarnedBy {
+     font-size: .75rem
+   }
```

#### 391. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2245-L2248` → after: `L9652-L9658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9652-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9652-L9658) · [Before (L2245-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2245-L2248)

```diff
- .WorldPanel .WorldPanelCoordinates {
-   background-color: #1e1e2e;
-   border-bottom: 1px solid #313244;
-   column-gap: .5rem;
+ .MenuBarWallet {
+   align-items: center;
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
```

#### 392. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2250-L2254` → after: `L9660-L9670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9660-L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9660-L9670) · [Before (L2250-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2250-L2254)

```diff
-   flex-wrap: wrap;
-   font-family: monospace;
-   font-size: .9rem;
-   padding: .3rem .8rem;
-   white-space: nowrap
+   flex-shrink: 0;
+   font: inherit;
+   font-size: 1.6rem;
+   height: 4rem;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0 1rem;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
```

#### 393. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2257-L2258` → after: `L9673-L9676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9673-L9676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9673-L9676) · [Before (L2257-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2257-L2258)

```diff
- .WorldPanel .WorldPanelCoordinates .WorldPanelCoordsLabel {
-   color: #a6adc8
+ @media(max-width:600px) {
+   .MenuBarWallet {
+     height: max(4rem, 48px)
+   }
```

#### 394. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2261-L2262` → after: `L9679-L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9679-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9679-L9682) · [Before (L2261-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2261-L2262)

```diff
- .WorldPanel .WorldPanelCoordinates .WorldPanelCoordsLabel:not(:first-child) {
-   margin-left: .7rem
+ @media(hover:hover) {
+   .MenuBarWallet:hover {
+     background-color: #394980
+   }
```

#### 395. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2265-L2266` → after: `L9685-L9686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9685-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9685-L9686) · [Before (L2265-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2265-L2266)

```diff
- .WorldPanel .WorldPanelCoordinates .WorldPanelCoordsName {
-   color: #89b4fa
+ .MenuBarWallet.pad-focused {
+   background-color: #394980
```

#### 396. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2269-L2273` → after: `L9689-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9689-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9689-L9692) · [Before (L2269-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2269-L2273)

```diff
- .WorldPanel .WorldPanelSlot {
-   cursor: pointer;
-   flex: 1 1;
-   min-height: 0;
-   position: relative
+ @media(hover:none) {
+   .MenuBarWallet:active {
+     background-color: #394980
+   }
```

#### 397. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2276-L2277` → after: `L9695-L9697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9695-L9697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9695-L9697) · [Before (L2276-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2276-L2277)

```diff
- .WorldPanel .WorldPanelSlot.TouchControl {
-   pointer-events: none
+ .MenuBarWallet[data-pressing] {
+   background-color: #3c4b68;
+   transition: none
```

#### 398. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2280-L2281` → after: `L9700-L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9700-L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9700-L9702) · [Before (L2280-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2280-L2281)

```diff
- .WorldPanel .WorldPanelSlot.Picking {
-   cursor: crosshair
+ .MenuPageTabs {
+   display: flex;
+   overflow: hidden
```

#### 399. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2284-L2295` → after: `L9705-L9709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9705-L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9705-L9709) · [Before (L2284-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2284-L2295)

```diff
- .WorldPanel .WorldPanelSlot .WorldPanelCrosshair {
-   color: #fff;
-   font-size: 1.3rem;
-   font-weight: 900;
-   left: 50%;
-   line-height: 1;
-   margin-top: -2px;
-   pointer-events: none;
-   position: absolute;
-   text-shadow: -1.2px 0 #000, 0 1.2px #000, 1.2px 0 #000, 0 -1.2px #000;
-   top: 50%;
-   translate: -50% -50%
+ .MenuPageTabs .MenuPageTabsRow {
+   display: flex;
+   flex: none;
+   font-size: 1.2rem;
+   gap: .4rem
```

#### 400. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2298` → after: `L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9712) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2298)

```diff
- .WorldPanel .WorldPanelSlot .WorldPanelHint {
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab {
```

#### 401. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2300-L2302` → after: `L9714-L9715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9714-L9715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9714-L9715) · [Before (L2300-L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2300-L2302)

```diff
-   background-color: rgba(23, 29, 51, .6);
-   border-radius: 0;
-   bottom: .8rem;
+   box-shadow: inset 0 -.2rem 0 #d2d2d2;
+   box-sizing: border-box;
```

#### 402. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2305-L2310` → after: `L9719-L9724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9719-L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9719-L9724) · [Before (L2305-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2305-L2310)

```diff
-   gap: .5rem;
-   left: 50%;
-   padding: .3rem .8rem;
-   pointer-events: none;
-   position: absolute;
-   translate: -50% 0;
+   font-weight: 800;
+   gap: .5em;
+   justify-content: center;
+   min-width: 4em;
+   padding: 0 1.1em;
+   transition: background-color .12s, color .12s, box-shadow .12s;
```

#### 403. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2314-L2315` → after: `L9728-L9733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9728-L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9728-L9733) · [Before (L2314-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2314-L2315)

```diff
- .WorldPanel .WorldPanelSlot .WorldPanelHint .KeyboardButtonRepresentation {
-   margin-bottom: .2em
+ @media(hover:hover) {
+   .MenuPageTabs .MenuPageTabsRow .MenuPageTab:hover {
+     background-color: #394980;
+     box-shadow: inset 0 -.2rem 0 #b3820e;
+     color: #fff
+   }
```

#### 404. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2318-L2328` → after: `L9736-L9739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9736-L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9736-L9739) · [Before (L2318-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2318-L2328)

```diff
- .WorldPanel .WorldPanelSlot .WorldPanelWaiting {
-   align-items: center;
-   background-color: rgba(23, 29, 51, .6);
-   color: #fff;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.4rem;
-   gap: .8rem;
-   inset: 0;
-   justify-content: center;
-   position: absolute
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab.pad-focused {
+   background-color: #394980;
+   box-shadow: inset 0 -.2rem 0 #b3820e;
+   color: #fff
```

#### 405. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2331-L2332` → after: `L9742-L9747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9742-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9742-L9747) · [Before (L2331-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2331-L2332)

```diff
- .CodeEditorLight .WorldPanel {
-   color: #4c4f69
+ @media(hover:none) {
+   .MenuPageTabs .MenuPageTabsRow .MenuPageTab:active {
+     background-color: #394980;
+     box-shadow: inset 0 -.2rem 0 #b3820e;
+     color: #fff
+   }
```

#### 406. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2335-L2337` → after: `L9750-L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9750-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9750-L9754) · [Before (L2335-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2335-L2337)

```diff
- .CodeEditorLight .WorldPanel .WorldPanelHeader {
-   background-color: #e6e9ef;
-   border-bottom-color: #ccd0da
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab.MenuPageTabOpen {
+   background-color: #3c4b68;
+   box-shadow: inset 0 -.3rem 0 #ffb914;
+   color: #ffb914;
+   cursor: default
```

#### 407. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2340-L2342` → after: `L9757-L9762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9757-L9762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9757-L9762) · [Before (L2340-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2340-L2342)

```diff
- .CodeEditorLight .WorldPanel .WorldPanelCoordinates {
-   background-color: #eff1f5;
-   border-bottom-color: #ccd0da
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab:active,
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab[data-pressing] {
+   background-color: #2d384e;
+   box-shadow: inset 0 -.3rem 0 #ffb914;
+   color: #ffb914;
+   transition: none
```

#### 408. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2345-L2346` → after: `L9765-L9767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9765-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9765-L9767) · [Before (L2345-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2345-L2346)

```diff
- .CodeEditorLight .WorldPanel .WorldPanelCoordinates .WorldPanelCoordsLabel {
-   color: #6c6f85
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab.MenuPageTabJoined {
+   border-left: 1px solid hsla(0, 0%, 96%, .1);
+   margin-left: -.4rem
```

#### 409. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2349-L2350` → after: `L9770-L9771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9770-L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9770-L9771) · [Before (L2349-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2349-L2350)

```diff
- .CodeEditorLight .WorldPanel .WorldPanelCoordinates .WorldPanelCoordsName {
-   color: #1e66f5
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab .NewBadge {
+   flex-shrink: 0
```

#### 410. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2353-L2355` → after: `L9774-L9777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9774-L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9774-L9777) · [Before (L2353-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2353-L2355)

```diff
- .CodeEditorMainArea.WorldCovers>.CodeEditorCentre>:not(.Covers),
- .CodeEditorMainArea.WorldCovers>:not(.Covers, .CodeEditorCentre, .PanelDockGuides) {
-   visibility: hidden
+ [data-page-tabs=compact]>.MenuPageTabs .MenuPageTab,
+ [data-page-tabs=icons]>.MenuPageTabs .MenuPageTab,
+ [data-page-tabs=named]>.MenuPageTabs .MenuPageTab {
+   padding: 0 .8em
```

#### 411. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2358-L2361` → after: `L9780-L9782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9780-L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9780-L9782) · [Before (L2358-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2358-L2361)

```diff
- @media(max-width:900px) {
-   .CodeEditorMainArea.WorldCoversWhenNarrow>:not(.CoversWhenNarrow) {
-     visibility: hidden
-   }
+ [data-page-tabs=compact]>.MenuPageTabs .MenuPageTab,
+ [data-page-tabs=icons]>.MenuPageTabs .MenuPageTab {
+   min-width: max(3em, 44px)
```

#### 412. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2364-L2371` → after: `L9785-L9795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9785-L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9785-L9795) · [Before (L2364-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2364-L2371)

```diff
- .CodeEditorBg.WorldTouchControl,
- .CodeEditorBg.WorldTouchControl .CodeEditorCentre,
- .CodeEditorBg.WorldTouchControl .CodeEditorDock,
- .CodeEditorBg.WorldTouchControl .CodeEditorMainArea,
- .CodeEditorBg.WorldTouchControl .DockedWorld,
- .CodeEditorBg.WorldTouchControl .HoldsWorld,
- .CodeEditorBg.WorldTouchControl .WorldPanel {
-   pointer-events: none
+ [data-page-tabs=compact]>.MenuPageTabs .MenuPageTab:not(.MenuPageTabOpen) .MenuPageTabName,
+ [data-page-tabs=icons]>.MenuPageTabs .MenuPageTabName {
+   border: 0;
+   clip-path: inset(50%);
+   flex-shrink: 0;
+   margin-inline-end: calc(-1px - .5em);
+   max-height: 1px;
+   max-width: 1px;
+   overflow: hidden;
+   padding: 0;
+   white-space: nowrap
```

#### 413. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2374-L2382` → after: `L9798-L9801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9798-L9801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9798-L9801) · [Before (L2374-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2374-L2382)

```diff
- .CodeEditorBg.WorldTouchControl .CodeEditorCentre>:not(.HoldsWorld),
- .CodeEditorBg.WorldTouchControl .CodeEditorDock>:not(.DockedWorld),
- .CodeEditorBg.WorldTouchControl .CodeEditorMainArea>:not(.HoldsWorld, .CodeEditorMessage, .PanelDockGuides),
- .CodeEditorBg.WorldTouchControl .ResizableSidePanelClose,
- .CodeEditorBg.WorldTouchControl .ResizableSidePanelHandle,
- .CodeEditorBg.WorldTouchControl .WorldPanelCoordinates,
- .CodeEditorBg.WorldTouchControl .WorldPanelHeader,
- .CodeEditorBg.WorldTouchControl>:not(.CodeEditorMainArea, .CodeEditorTopBar, .CodeEditorMessage) {
-   pointer-events: auto
+ [data-page-tabs=dropdown]>.MenuPageTabs {
+   pointer-events: none;
+   position: absolute;
+   visibility: hidden
```

#### 414. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2385-L2393` → after: `L9804-L9807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9804-L9807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9804-L9807) · [Before (L2385-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2385-L2393)

```diff
- .CodeEditorConsolePanel {
-   background-color: #1e1e2e;
-   color: #cdd6f4;
-   display: flex;
-   flex-direction: column;
-   font-size: 1rem;
-   min-height: 0;
-   overflow-wrap: break-word;
-   word-break: break-word
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs {
+   align-self: center;
+   flex: none;
+   margin-bottom: 0
```

#### 415. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2396-L2405` → after: `L9810-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9810-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9810-L9813) · [Before (L2396-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2396-L2405)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader {
-   align-items: center;
-   background-color: #181825;
-   border-bottom: 1px solid #313244;
-   box-sizing: border-box;
-   display: flex;
-   gap: .6rem;
-   min-height: var(--panelHeaderHeight);
-   padding: .6rem .8rem;
-   padding-right: calc(.8rem + var(--panelCloseGap) + var(--panelCloseWidth))
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs .MenuBarTabsDropdown .BloxdDropdownControl,
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageTabsDropdownControl {
+   height: 4rem;
+   padding: 0 calc(20px + .4em) 0 .8em
```

#### 416. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2408-L2411` → after: `L9816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9816) · [Before (L2408-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2408-L2411)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader .CodeEditorConsoleTitle {
-   font-size: 1.1rem;
-   font-weight: 700
- }
+ @media(max-width:600px) {
```

#### 417. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2413-L2415` → after: `L9818-L9821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9818-L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9818-L9821) · [Before (L2413-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2413-L2415)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader {
-   flex-wrap: wrap
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs,
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarControls {
+     gap: .4rem
+   }
```

#### 418. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2417-L2419` → after: `L9823-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9823-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9823-L9825) · [Before (L2417-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2417-L2419)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader .CodeEditorConsoleTitle {
-   flex: 1 1
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageLeave .ButtonBody {
+     padding-inline: .8rem
+   }
```

#### 419. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2421-L2423` → after: `L9827-L9829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9827-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9827-L9829) · [Before (L2421-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2421-L2423)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader .CodeEditorConsoleButton {
-   font-size: 1rem
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuBarWallet {
+     padding: 0 .4rem
+   }
```

#### 420. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2425-L2431` → after: `L9831-L9833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9831-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9831-L9833) · [Before (L2425-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2425-L2431)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader .CodeEditorConsoleButton .ButtonBody {
-   align-items: center;
-   display: flex;
-   gap: .35rem;
-   line-height: 1;
-   padding: .3rem .7rem
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuBarWallet .StoreWalletPlusContainer {
+     display: none
+   }
```

#### 421. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2433-L2438` → after: `L9835-L9838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9835-L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9835-L9838) · [Before (L2433-L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2433-L2438)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleFilters {
-   border-bottom: 1px solid #313244;
-   display: flex;
-   font-size: .9rem;
-   padding: .4rem .8rem
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs {
+     flex: 0 1 auto;
+     min-width: 0
+   }
```

#### 422. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2440-L2444` → after: `L9840-L9842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9840-L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9840-L9842) · [Before (L2440-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2440-L2444)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleEmpty {
-   color: #a6adc8;
-   flex: 1 1;
-   padding: .8rem
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs .MenuBarTabsDropdown .BloxdDropdownControl .MenuBarTab>.MenuBarTabIcon {
+     display: none
+   }
```

#### 423. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2446-L2451` → after: `L9844-L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9844-L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9844-L9848) · [Before (L2446-L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2446-L2451)

```diff
- .CodeEditorConsolePanel .ConsoleListView {
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 0
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs .MenuBarTabsDropdown .BloxdDropdownControl,
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageTabsDropdownControl {
+     height: max(4rem, 48px);
+     padding: 0 calc(16px + .4em) 0 .6em
+   }
```

#### 424. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2453-L2462` → after: `L9850-L9853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9850-L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9850-L9853) · [Before (L2453-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2453-L2462)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleList {
-   flex: 1 1;
-   font-family: monospace;
-   font-size: .9rem;
-   margin-right: calc(var(--handleWidth) - 2px);
-   min-height: 0;
-   overflow-y: auto;
-   user-select: text;
-   -webkit-user-select: text
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs .MenuBarTabsDropdown .BloxdDropdownControl .Dropdown-arrow,
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageTabsDropdownControl .Dropdown-arrow {
+     right: 6px
+   }
```

#### 425. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2464-L2470` → after: `L9855-L9857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9855-L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9855-L9857) · [Before (L2464-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2464-L2470)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRunDivider {
-   background-color: #181825;
-   border-bottom: 1px solid #313244;
-   color: #a6adc8;
-   font-weight: 700;
-   padding: .3rem .8rem
- }
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageTabsDropdown:has(+.EverythingMenuBarTabs:not(:empty)) {
+     flex-shrink: 0
+   }
```

#### 426. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2472-L2473` → after: `L9859-L9869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9859-L9869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9859-L9869) · [Before (L2472-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2472-L2473)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRunDivider.ConsoleRunFailed {
-   color: #f38ba8
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageTabsDropdown:has(+.EverythingMenuBarTabs:not(:empty)) .MenuPageTabsDropdownName {
+     border: 0;
+     clip-path: inset(50%);
+     height: 1px;
+     margin: -1px;
+     overflow: hidden;
+     padding: 0;
+     position: absolute;
+     white-space: nowrap;
+     width: 1px
+   }
```

#### 427. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2476-L2478` → after: `L9872-L9873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9872-L9873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9872-L9873) · [Before (L2476-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2476-L2478)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow {
-   border-bottom: 1px solid #313244;
-   padding: .3rem .8rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs[data-page-tabs=dropdown] .EverythingMenuBarControls {
+   flex-grow: 0
```

#### 428. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2481-L2485` → after: `L9876-L9885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9876-L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9876-L9885) · [Before (L2481-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2481-L2485)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowMain {
-   align-items: baseline;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .2rem .5rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs:not([data-page-tabs=full]) .MenuPageLeave .LeaveLobbyText {
+   border: 0;
+   clip-path: inset(50%);
+   flex-shrink: 0;
+   margin-inline-end: calc(-1px - var(--leaveLabelGap));
+   max-height: 1px;
+   max-width: 1px;
+   overflow: hidden;
+   padding: 0;
+   white-space: nowrap
```

#### 429. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2488-L2489` → after: `L9888-L9892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9888-L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9888-L9892) · [Before (L2488-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2488-L2489)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowCallback {
-   color: #a6adc8
+ .MenuPageTabsDropdown {
+   display: none;
+   flex: 0 1 auto;
+   font-size: 1.2rem;
+   min-width: 0
```

#### 430. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2492-L2494` → after: `L9895-L9896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9895-L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9895-L9896) · [Before (L2492-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2492-L2494)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowText {
-   flex: 1 1 10rem;
-   white-space: pre-wrap
+ [data-page-tabs=dropdown] .MenuPageTabsDropdown {
+   display: flex
```

#### 431. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2497-L2500` → after: `L9899-L9900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9899-L9900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9899-L9900) · [Before (L2497-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2497-L2500)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowCount {
-   background-color: #313244;
-   font-size: .8rem;
-   padding: 0 .3rem
+ .MenuPageTabsDropdown .Dropdown-root {
+   min-width: 0
```

#### 432. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2503-L2519` → after: `L9903-L9909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9903-L9909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9903-L9909) · [Before (L2503-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2503-L2519)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowDetails,
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowLine {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   color: #89b4fa;
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-decoration: underline;
-   text-shadow: inherit;
- ... (1 more removed lines; see GitHub link above)
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl {
+   align-items: center;
+   box-sizing: border-box;
+   color: #ffb914;
+   display: flex;
+   font-weight: 800;
+   overflow: visible
```

#### 433. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2522-L2526` → after: `L9912-L9914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9912-L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9912-L9914) · [Before (L2522-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2522-L2526)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowRaw {
-   color: #a6adc8;
-   font: inherit;
-   margin: .3rem 0 0;
-   white-space: pre-wrap
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl,
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl:hover {
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), inset 0 -.3rem 0 #ffb914
```

#### 434. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2529-L2530` → after: `L9917-L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9917-L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9917-L9919) · [Before (L2529-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2529-L2530)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowError .ConsoleRowText {
-   color: #f38ba8
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl .Dropdown-placeholder {
+   min-width: 0;
+   width: auto
```

#### 435. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2533-L2534` → after: `L9922-L9927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9922-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9922-L9927) · [Before (L2533-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2533-L2534)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowNotice .ConsoleRowText {
-   color: #a6adc8
+ @media(pointer:coarse) {
+   .MenuPageTabsDropdown .MenuPageTabsDropdownControl:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 436. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2537-L2538` → after: `L9930-L9933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9930-L9933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9930-L9933) · [Before (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2537-L2538)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowResult .ConsoleRowText {
-   color: #a6e3a1
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl .Dropdown-placeholder {
+   align-items: center;
+   display: flex;
+   gap: .5em
```

#### 437. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2541-L2543` → after: `L9936-L9937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9936-L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9936-L9937) · [Before (L2541-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2541-L2543)

```diff
- .CodeEditorLight .CodeEditorConsolePanel {
-   background-color: #eff1f5;
-   color: #4c4f69
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl .MenuPageTabsDropdownCurrent {
+   display: contents
```

#### 438. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2546-L2548` → after: `L9940-L9941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9940-L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9940-L9941) · [Before (L2546-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2546-L2548)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .CodeEditorConsoleHeader {
-   background-color: #e6e9ef;
-   border-bottom-color: #ccd0da
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl .MenuPageTabsDropdownCurrent>:not(:first-child) {
+   display: none
```

#### 439. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2551-L2552` → after: `L9944-L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9944-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9944-L9948) · [Before (L2551-L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2551-L2552)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .CodeEditorConsoleFilters {
-   border-bottom-color: #ccd0da
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl .MenuPageTabsDropdownName {
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 440. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2555-L2556` → after: `L9951-L9954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9951-L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9951-L9954) · [Before (L2555-L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2555-L2556)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .CodeEditorConsoleEmpty {
-   color: #6c6f85
+ @supports(overflow-x:clip) {
+   .MenuPageTabsDropdown .MenuPageTabsDropdownControl .MenuPageTabsDropdownName {
+     overflow-x: clip
+   }
```

#### 441. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2559-L2562` → after: `L9957-L9960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9957-L9960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9957-L9960) · [Before (L2559-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2559-L2562)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRunDivider {
-   background-color: #e6e9ef;
-   border-bottom-color: #ccd0da;
-   color: #6c6f85
+ @supports not (overflow-x:clip) {
+   .MenuPageTabsDropdown .MenuPageTabsDropdownControl .MenuPageTabsDropdownName {
+     overflow-y: hidden
+   }
```

#### 442. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2565-L2566` → after: `L9963-L9968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9963-L9968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9963-L9968) · [Before (L2565-L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2565-L2566)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRunDivider.ConsoleRunFailed {
-   color: #d20f39
+ .MenuPageTabsDropdown .MenuPageTabsDropdownMenu {
+   font-size: 1.4rem;
+   max-height: calc(100vh - var(--menuBarBottom) - var(--notchBottom) - 2rem);
+   max-width: calc(100vw - var(--notchLeft) - var(--notchRight) - max(1rem, 14px)*2);
+   min-width: 100%;
+   width: max-content
```

#### 443. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2569-L2570` → after: `L9971-L9974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9971-L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9971-L9974) · [Before (L2569-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2569-L2570)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow {
-   border-bottom-color: #ccd0da
+ @supports(height:100dvh) {
+   .MenuPageTabsDropdown .MenuPageTabsDropdownMenu {
+     max-height: calc(100dvh - var(--menuBarBottom) - var(--notchBottom) - 2rem)
+   }
```

#### 444. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2573-L2575` → after: `L9977-L9979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9977-L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9977-L9979) · [Before (L2573-L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2573-L2575)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowCallback,
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowRaw {
-   color: #6c6f85
+ .MenuPageTabsDropdown .MenuPageTabsDropdownMenu .Dropdown-option {
+   display: flex;
+   padding: 0
```

#### 445. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2578-L2579` → after: `L9982-L9990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9982-L9990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9982-L9990) · [Before (L2578-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2578-L2579)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowCount {
-   background-color: #ccd0da
+ .MenuPageTabsDropdown .MenuPageTabsDropdownMenu .MenuPageTabsDropdownRow {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   flex: 1 1 auto;
+   gap: .6rem;
+   min-height: 3.4rem;
+   min-width: 0;
+   padding: .4rem 1.4rem
```

#### 446. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2582-L2584` → after: `L9993-L9998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR9993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L9993-L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L9993-L9998) · [Before (L2582-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2582-L2584)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowDetails,
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowLine {
-   color: #1e66f5
+ @media(pointer:coarse) {
+   .MenuPageTabsDropdown .MenuPageTabsDropdownMenu .MenuPageTabsDropdownRow {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 447. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2587-L2588` → after: `L10001-L10003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10001-L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10001-L10003) · [Before (L2587-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2587-L2588)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowError .ConsoleRowText {
-   color: #d20f39
+ .MenuPageTabsDropdown .MenuPageTabsDropdownMenu .MenuPageTabsDropdownRow[data-pressing] {
+   background-color: rgba(57, 73, 128, .6);
+   transition: none
```

#### 448. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2591-L2592` → after: `L10006-L10007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10006-L10007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10006-L10007) · [Before (L2591-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2591-L2592)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowNotice .ConsoleRowText {
-   color: #6c6f85
+ .MenuPageTabsDropdown .MenuPageTabsDropdownMenu .MenuPageTabsDropdownRow>* {
+   flex-shrink: 0
```

#### 449. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2595-L2596` → after: `L10010-L10015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10010-L10015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10010-L10015) · [Before (L2595-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2595-L2596)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowResult .ConsoleRowText {
-   color: #40a02b
+ .MenuPageTabsDropdown .MenuPageTabsDropdownMenu .MenuPageTabsDropdownRow .MenuPageTabsDropdownRowName {
+   flex: 1 1 auto;
+   min-width: 0;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 450. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2599-L2603` → after: `L10018-L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10018-L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10018-L10021) · [Before (L2599-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2599-L2603)

```diff
- .CodeEditorPaneSwitch {
-   align-self: center;
-   display: none;
-   margin-left: .8rem;
-   pointer-events: auto
+ @supports(overflow-x:clip) {
+   .MenuPageTabsDropdown .MenuPageTabsDropdownMenu .MenuPageTabsDropdownRow .MenuPageTabsDropdownRowName {
+     overflow-x: clip
+   }
```

#### 451. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2606-L2608` → after: `L10024-L10026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10024-L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10024-L10026) · [Before (L2606-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2606-L2608)

```diff
- @media(max-width:900px) {
-   .CodeEditorPaneSwitch {
-     display: flex
+ @supports not (overflow-x:clip) {
+   .MenuPageTabsDropdown .MenuPageTabsDropdownMenu .MenuPageTabsDropdownRow .MenuPageTabsDropdownRowName {
+     overflow-y: hidden
```

#### 452. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2711-L2717` → after: `L10129-L10135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10129-L10135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10129-L10135) · [Before (L2711-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2711-L2717)

```diff
- .CodeEditorWindowsMenu {
-   flex-shrink: 0;
-   position: relative
- }
- 
- .CodeEditorWindowsMenu .CodeEditorWindowsCaret {
-   margin-left: .5em
+ .MatchReplayCard {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   gap: .75rem;
+   padding: .4rem .6rem .4rem 1rem;
+   pointer-events: auto
```

#### 453. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2720-L2722` → after: `L10138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10138) · [Before (L2720-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2720-L2722)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList {
-   bottom: calc(100% + .5rem);
-   color: #fff;
+ .MatchReplayCard .MatchReplayCardText {
```

#### 454. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2725-L2729` → after: `L10141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10141) · [Before (L2725-L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2725-L2729)

```diff
-   left: 0;
-   min-width: 13rem;
-   padding: .4rem 0;
-   position: absolute;
-   z-index: 600
+   min-width: 0
```

#### 455. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2732-L2738` → after: `L10144-L10148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10144-L10148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10144-L10148) · [Before (L2732-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2732-L2738)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry {
-   align-items: center;
-   cursor: pointer;
-   display: flex;
-   font-size: 1.1rem;
-   gap: .75rem;
-   padding: .5rem 1rem;
+ .MatchReplayCard .MatchReplayCardText .MatchReplayCardTitle {
+   color: #ffce5b;
+   font-size: 1.5rem;
+   overflow: hidden;
+   text-overflow: ellipsis;
```

#### 456. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2742-L2746` → after: `L10152-L10154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10152-L10154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10152-L10154) · [Before (L2742-L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2742-L2746)

```diff
- @media(hover:hover) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry:hover {
-     background-color: #3c4b68;
-     color: #ffb914
-   }
+ .MatchReplayCard .MatchReplayCardText .MatchReplayCardPlay {
+   color: #d2d2d2;
+   font-size: 1.3rem
```

#### 457. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2749-L2751` → after: `L10157-L10158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10157-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10157-L10158) · [Before (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2749-L2751)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry.pad-focused {
-   background-color: #3c4b68;
-   color: #ffb914
+ .MatchReplayCard .MatchReplayCardClose {
+   margin: -.4rem -.6rem -.4rem 0
```

#### 458. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2754-L2757` → after: `L10161-L10170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10161-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10161-L10170) · [Before (L2754-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2754-L2757)

```diff
- @media(hover:none) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry:active {
-     background-color: #3c4b68;
-     color: #ffb914
+ .MatchReplayCard .MatchReplayCardWatch {
+   flex-shrink: 0;
+   font-size: 1.7rem
+ }
+ 
+ @media(pointer:coarse) {
+   .MatchReplayCard .MatchReplayCardWatch {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 459. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2761-L2762` → after: `L10174-L10175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10174-L10175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10174-L10175) · [Before (L2761-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2761-L2762)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry .CodeEditorWindowName {
-   flex: 1 1
+ .MatchReplayCard .MatchReplayCardWatch .ButtonBody {
+   padding: .5rem 1.2rem
```

#### 460. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L2765-L2768` → after: `L10178-L10190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR10178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L10178-L10190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/266.css#L10178-L10190) · [Before (L2765-L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/266.css#L2765-L2768)

```diff
- @media(max-width:900px) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry.CodeEditorWorldEntry {
-     display: none
-   }
+ .MatchReplayMenuRow {
+   background-color: #1d2540;
+   box-sizing: border-box;
+   display: flex;
+   flex-shrink: 0;
+   justify-content: center;
+   padding: .5rem 1rem 2rem;
+   width: 100%
+ }
+ 
+ .MatchReplayMenuRow .MatchReplayCard {
+   box-sizing: border-box;
+   max-width: 100%
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/301.css` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/css/301.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-da9d9c46a3c0184e726dd924980ae05b440eadcd643ee311fc47ae318a086d93)

#### 1. `bundles/preprod.bloxd.io/chunks/css/301.css` (Changed code · before: `L1-L666` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-da9d9c46a3c0184e726dd924980ae05b440eadcd643ee311fc47ae318a086d93R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-da9d9c46a3c0184e726dd924980ae05b440eadcd643ee311fc47ae318a086d93) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/301.css#L1) · [Before (L1-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/301.css#L1-L666)

```diff
- @keyframes newPlayerDealRise {
-   0% {
-     opacity: 0;
-     translate: 0 .8rem
-   }
- }
- 
- @keyframes newPlayerDealDrop {
-   0% {
-     opacity: 0;
-     translate: 0 -.6rem
-   }
- }
- 
- @keyframes newPlayerDealPop {
-   0% {
- ... (650 more removed lines; see GitHub link above)
+ .MobPreview {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/301.css` (Changed code · before: `L670-L684` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-da9d9c46a3c0184e726dd924980ae05b440eadcd643ee311fc47ae318a086d93R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-da9d9c46a3c0184e726dd924980ae05b440eadcd643ee311fc47ae318a086d93) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/301.css#L5-L8) · [Before (L670-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/301.css#L670-L684)

```diff
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt img {
-   max-height: 100%;
-   max-width: 100%;
-   object-fit: contain
- }
- 
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt .NewPlayerDealTag {
-   --boxBackground: #ffb914;
-   color: #171d33;
-   font-size: 1rem;
-   font-weight: 900;
-   left: -.6rem;
-   letter-spacing: .02em;
-   line-height: 1.15;
-   padding: .1rem .55rem;
+ .MobPreview .MobPreviewCanvas {
+   height: 100%;
+   inset: 0;
+   outline: none;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/304.css` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/css/304.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983)

#### 1. `bundles/preprod.bloxd.io/chunks/css/304.css` (Changed code · before: `L1-L74` → after: `L1-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983) · [After (L1-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/304.css#L1-L11) · [Before (L1-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/304.css#L1-L74)

```diff
- @media(orientation:portrait) {
-   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft:has(~.GameAchievementsPanel) .GameInformationTopLeftBody:after {
-     min-height: 0
-   }
- }
- 
- .GameAchievementsPanel {
-   align-self: stretch;
-   flex: 0 1 24rem;
-   margin: 1rem 1rem 3rem 0;
-   min-width: 15rem;
-   position: relative;
-   z-index: 3
- }
- 
- @media(orientation:portrait) {
- ... (58 more removed lines; see GitHub link above)
+ .ProfileCardAchievements {
+   align-items: center;
+   background-color: rgba(57, 73, 128, .4);
+   display: flex;
+   gap: .5rem;
+   margin: .4rem .9rem 0;
+   min-width: 0;
+   padding: .3rem .5rem
+ }
+ 
+ .ProfileCardAchievements .ProfileCardAchievementsLevel {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/304.css` (Changed code · before: `L78` → after: `L15-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983) · [After (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/304.css#L15-L30) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/304.css#L78)

```diff
-   font-size: 1.2rem;
+   font-size: .85rem;
+   gap: .3rem
+ }
+ 
+ .ProfileCardAchievements .AchievementShowcaseBanner {
+   margin-left: auto
+ }
+ 
+ .UnlockedAchievementIcon {
+   display: inline-flex
+ }
+ 
+ .AchievementShowcaseBanner {
+   background: linear-gradient(#463bd9, #6d2895);
+   clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - .9rem), 0 100%);
+   display: flex;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/304.css` (Changed code · before: `L80-L96` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/304.css#L32-L37) · [Before (L80-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/304.css#L80-L96)

```diff
-   margin: 0
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .GameAchievementsPanelTitle .svg-inline--fa {
-   color: #ffb914
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .AchievementProgress {
-   flex: 1 1 auto
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .GameAchievementsPanelCount {
-   color: #d2d2d2;
-   font-size: .9rem
- }
- 
- ... (1 more removed lines; see GitHub link above)
+   justify-content: space-around;
+   padding: .8rem .8rem 1.6rem
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot {
+   align-items: center;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/304.css` (Changed code · before: `L99-L205` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/304.css#L40-L41) · [Before (L99-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/304.css#L99-L205)

```diff
-   gap: .35rem
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow {
-   gap: .6rem;
-   padding: .45rem .6rem
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow .AchievementRowIcon {
-   font-size: 1.1rem
- }
- 
- .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow .AchievementRowBody {
-   gap: .15rem;
-   overflow-wrap: break-word
- }
- ... (91 more removed lines; see GitHub link above)
+   font-size: 1.4rem;
+   gap: .35rem;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/304.css` (Changed code · before: `L207-L277` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983) · [After (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/304.css#L43-L49) · [Before (L207-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/304.css#L207-L277)

```diff
-   overflow-wrap: anywhere
- }
- 
- .AchievementRow .AchievementRowBody .AchievementRowHeading {
-   align-items: center;
-   display: flex;
-   gap: .8rem
- }
- 
- .AchievementRow .AchievementRowBody .AchievementRowHeading .AchievementRowTitle {
-   flex: 1 1 auto;
-   font-size: 1.2rem;
-   font-weight: 800;
-   min-width: 0
- }
- 
- ... (55 more removed lines; see GitHub link above)
+   width: 6.5rem
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot .AchievementShowcaseSlotTitle {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   display: -webkit-box;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/304.css` (Changed code · before: `L280-L287` → after: `L52-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-9f56127cc454a3904937a42e5d5bce3d333afd6ac709354ce76bed7a854e7983) · [After (L52-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/304.css#L52-L120) · [Before (L280-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/304.css#L280-L287)

```diff
-   padding: 0 .4rem
- }
- 
- @media(max-height:500px) {
-   .AchievementRow {
-     gap: .7rem;
-     padding: .5rem .7rem
-   }
+   max-width: 100%;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-align: center;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot.Pickable {
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   font: inherit;
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/305.css` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/css/305.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d2312dc031ce64b179ad1371a8f9b301e710b3a5a2482148764a07f99a6c1264)

#### 1. `bundles/preprod.bloxd.io/chunks/css/305.css` (Changed code · before: `L1-L67` → after: `L1-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d2312dc031ce64b179ad1371a8f9b301e710b3a5a2482148764a07f99a6c1264R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-d2312dc031ce64b179ad1371a8f9b301e710b3a5a2482148764a07f99a6c1264) · [After (L1-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/305.css#L1-L181) · [Before (L1-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/305.css#L1-L67)

```diff
- .NotificationToast.AchievementNotificationToast {
-   border-left-color: var(--achievement-colour);
-   border-left-width: .25rem
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastIcon .AchievementNotificationToastIcon {
-   font-size: max(1.1rem, 11px)
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementDifficultyPips,
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementUnverifiedBadge {
-   margin-right: .4rem;
-   vertical-align: .1em
- }
- 
- .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementUnverifiedBadge {
- ... (51 more removed lines; see GitHub link above)
+ @media(orientation:portrait) {
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft:has(~.GameAchievementsPanel) .GameInformationTopLeftBody:after {
+     min-height: 0
+   }
+ }
+ 
+ .GameAchievementsPanel {
+   align-self: stretch;
+   flex: 0 1 24rem;
+   margin: 1rem 1rem 3rem 0;
+   min-width: 15rem;
+   position: relative;
+   z-index: 3
+ }
+ 
+ @media(orientation:portrait) {
+ ... (165 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/306.css` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/css/306.css` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635)

#### 1. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L1-L17` → after: `L1-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L1-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L1-L89) · [Before (L1-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L1-L17)

```diff
- .SeasonPassRewardPreviewCharacter {
-   height: 100%;
-   width: 100%
- }
- 
- .SeasonPassRewardPreviewCharacter .CharCustomisationPreview,
- .SeasonPassRewardPreviewCharacter .CharCustomisationPreviewCanvas {
-   height: 100%;
-   outline: none;
-   width: 100%
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview {
-   --previewStageWidth: min(80vw, 22rem);
-   --previewStageHeight: min(50vh, 24rem);
-   align-items: center;
- ... (1 more removed lines; see GitHub link above)
+ .NotificationToast.AchievementNotificationToast {
+   border-left-color: var(--achievement-colour);
+   border-left-width: .25rem
+ }
+ 
+ .NotificationToast.AchievementNotificationToast .NotificationToastIcon .AchievementNotificationToastIcon {
+   font-size: max(1.1rem, 11px)
+ }
+ 
+ .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementDifficultyPips,
+ .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementUnverifiedBadge {
+   margin-right: .4rem;
+   vertical-align: .1em
+ }
+ 
+ .NotificationToast.AchievementNotificationToast .NotificationToastStatus .AchievementUnverifiedBadge {
+ ... (73 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L19-L24` → after: `L91-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L91-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L91-L139) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L19-L24)

```diff
-   gap: .75rem;
-   max-width: min(90vw, 36rem)
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader {
-   align-items: stretch;
+   gap: .3rem;
+   min-width: 0;
+   overflow-wrap: anywhere
+ }
+ 
+ .AchievementRow .AchievementRowBody .AchievementRowHeading {
+   align-items: center;
+   display: flex;
+   gap: .8rem
+ }
+ 
+ .AchievementRow .AchievementRowBody .AchievementRowHeading .AchievementRowTitle {
+   flex: 1 1 auto;
+   font-size: 1.2rem;
+   font-weight: 800;
+   min-width: 0
+ ... (33 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L27-L42` → after: `L142-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L142-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L142-L162) · [Before (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L27-L42)

```diff
-   gap: .5rem;
-   justify-content: center
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader>span {
-   align-items: center;
-   border: 1px solid #101010;
-   display: flex;
-   font-size: .9rem;
-   gap: .4rem;
-   padding: .3rem .7rem
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTier {
-   background-color: #ffb914;
-   box-shadow: inset 0 -.2rem 0 #b3820e;
+   font-size: .95rem;
+   gap: .4rem 1rem
+ }
+ 
+ .AchievementRow .AchievementRowBody .AchievementRowMeta:empty {
+   display: none
+ }
+ 
+ .AchievementRow .AchievementRowBody .AchievementRowMeta .AchievementProgress {
+   flex: 1 1 10rem
+ }
+ 
+ .AchievementRow .AchievementRowBody .AchievementRowMeta .AchievementRowCompanion {
+   align-items: center;
+   color: #82b3f5;
+   display: inline-flex;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L44-L72` → after: `L164-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L164-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L164-L347) · [Before (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L44-L72)

```diff
-   color: #fff;
-   font-weight: 900
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTrack {
-   background-color: #3c4b68
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTrack .HyperRankLogo {
-   height: 1.1rem
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewFinalTag {
-   background-color: #3c4b68;
-   border-color: #ffb914;
-   color: #ffce5b;
- ... (13 more removed lines; see GitHub link above)
+   font-size: .8rem;
+   font-weight: 800;
+   padding: 0 .4rem
+ }
+ 
+ @media(max-height:500px) {
+   .AchievementRow {
+     gap: .7rem;
+     padding: .5rem .7rem
+   }
+ }
+ 
+ .AchievementUnverifiedBadge {
+   border: 1px dashed #d2d2d2;
+   color: #d2d2d2;
+   flex-shrink: 0;
+ ... (168 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L74-L76` → after: `L349-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L349-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L349-L361) · [Before (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L74-L76)

```diff
-   display: flex;
-   height: var(--previewStageHeight);
-   isolation: isolate;
+   display: inline-flex;
+   flex-shrink: 0;
+   height: 2.5em;
+   position: relative;
+   width: 2.5em
+ }
+ 
+ .AchievementIcon .AchievementIconFace {
+   align-items: center;
+   background-color: var(--achievement-tile);
+   box-shadow: inset 0 0 0 .12em var(--achievement-tile-light);
+   display: flex;
+   inset: 0 0 .185em;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L78-L83` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L363-L366) · [Before (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L78-L83)

```diff
-   overflow: hidden;
-   position: relative;
-   width: var(--previewStageWidth)
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage:before {
+   position: absolute
+ }
+ 
+ .AchievementIcon .AchievementIconArt {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L85-L277` → after: `L368-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L368-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L368-L378) · [Before (L85-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L85-L277)

```diff
-   background: repeating-conic-gradient(rgba(255, 206, 91, .18) 0 9deg, transparent 9deg 22deg);
-   content: "";
-   left: 50%;
-   -webkit-mask: radial-gradient(circle closest-side, #000 20%, transparent);
-   mask: radial-gradient(circle closest-side, #000 20%, transparent);
-   pointer-events: none;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 150%;
-   z-index: -1
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview.SeasonPassRewardPreview-hyper .SeasonPassRewardPreviewStage {
-   background: linear-gradient(165deg, #6b62e1, #312998 55%, #171d33);
-   border: 2px solid #b3820e
- ... (177 more removed lines; see GitHub link above)
+   display: block;
+   height: auto;
+   overflow: visible;
+   width: 75%
+ }
+ 
+ .AchievementIcon .AchievementIconSecretMark {
+   color: #f6f6f6;
+   font-size: 1.1em;
+   font-weight: 800;
+   line-height: 1;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L281-L282` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L382-L383) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L281-L282)

```diff
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa,
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa {
+ .AchievementIcon .AchievementIconSecretMark .svg-inline--fa,
+ .AchievementIcon .AchievementIconSecretMark.svg-inline--fa {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L286-L287` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L387-L388) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L286-L287)

```diff
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa path:only-of-type,
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa path:only-of-type {
+ .AchievementIcon .AchievementIconSecretMark .svg-inline--fa path:only-of-type,
+ .AchievementIcon .AchievementIconSecretMark.svg-inline--fa path:only-of-type {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L294-L335` → after: `L395-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L395-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L395-L397) · [Before (L294-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L294-L335)

```diff
- .SeasonGifting .SeasonGiftingRoad {
-   --prize-card-height: 5rem
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .4rem .9rem
- }
- 
- @media(hover:hover) {
-   .SeasonGifting .SeasonGiftingRoad:hover .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-     visibility: visible
-   }
- }
- ... (26 more removed lines; see GitHub link above)
+ .AchievementIcon .AchievementIconLockBadge {
+   align-items: center;
+   background-color: #2e3a66;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L337-L460` → after: `L399-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L399-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L399-L403) · [Before (L337-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L337-L460)

```diff
-   flex: 1 1;
-   height: .9rem;
-   margin-top: calc((var(--prize-card-height) - .9rem)/2);
-   min-width: 2rem;
-   position: relative
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadFill {
-   background-color: #ffb914;
-   box-shadow: inset 0 .2rem 0 #ffce5b;
-   height: 100%
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-   font-size: .95rem;
-   left: calc(var(--gifting-fill)*100%);
- ... (108 more removed lines; see GitHub link above)
+   bottom: -.5em;
+   color: #d2d2d2;
+   display: flex;
+   font-size: .4em;
+   height: 2em;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L463-L629` → after: `L406-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L406-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L406-L449) · [Before (L463-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L463-L629)

```diff
-   right: -.6rem;
-   top: -.6rem;
-   width: 1.5rem
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadName {
-   font-size: .85rem;
-   line-height: 1.15;
-   max-width: 100%;
-   text-align: center
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadAmount {
-   color: #d2d2d2;
-   font-size: .8rem;
-   font-weight: 800
- ... (151 more removed lines; see GitHub link above)
+   right: -.5em;
+   width: 2em
+ }
+ 
+ .AchievementIcon.AchievementIconLocked {
+   --achievement-tile: #6b6f78;
+   --achievement-tile-light: #878a92;
+   --achievement-tile-dark: #5d5d5d
+ }
+ 
+ .AchievementTile-mastery {
+   --achievement-tile: #f5b81c;
+   --achievement-tile-light: #f7c547;
+   --achievement-tile-dark: #db9e0c
+ }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L633-L641` → after: `L453-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L453-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L453-L467) · [Before (L633-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L633-L641)

```diff
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
-   color: #ffd572;
-   font-size: .85rem;
-   font-weight: 800;
-   max-width: 12rem;
-   text-align: right
- }
- 
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonWrapper {
+ .AchievementProgress .AchievementProgressBar {
+   background-color: #171d33;
+   flex: 1 1 auto;
+   height: .35em;
+   max-width: 12em
+ }
+ 
+ .AchievementProgress .AchievementProgressBar .AchievementProgressBarFill {
+   background-color: #d2d2d2;
+   height: 100%
+ }
+ 
+ .AchievementProgress .AchievementProgressLabel {
+   font-feature-settings: "tnum";
+   color: #d2d2d2;
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L643-L802` → after: `L469-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L469-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L469-L500) · [Before (L643-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L643-L802)

```diff
-   position: relative
- }
- 
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButton {
-   font-size: 1rem
- }
- 
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellGift,
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift {
-   align-items: center;
-   align-self: center;
-   display: flex;
-   flex-shrink: 0;
-   font-size: max(.85rem, 11px);
-   justify-content: center;
- ... (144 more removed lines; see GitHub link above)
+   font-size: .9em;
+   font-variant-numeric: tabular-nums
+ }
+ 
+ .AchievementProgress.Compact {
+   gap: .4em
+ }
+ 
+ .AchievementProgress.Compact .AchievementProgressBar {
+   background-color: #171d33;
+   height: .3em;
+   max-width: none
+ }
+ 
+ .AchievementProgress.Compact .AchievementProgressLabel {
+   font-size: .85em
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/306.css` (Changed code · before: `L805-L889` → after: `L503-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-470a5fa45134e61b5c90f92405619d4011725e8bc55b6a3e742fa074e9534635) · [After (L503-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/306.css#L503-L527) · [Before (L805-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/306.css#L805-L889)

```diff
-   font-size: 1rem;
-   justify-content: center;
-   margin: 0;
-   min-height: 1.6rem;
-   min-width: 1.6rem;
-   padding: 0
- }
- 
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize.SeasonGiftingRowCrown {
-   color: #ffb914;
-   font-size: 1.1rem
- }
- 
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:focus-visible,
- .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:hover {
-   background-color: hsla(0, 0%, 100%, .12)
- ... (69 more removed lines; see GitHub link above)
+   gap: .4em
+ }
+ 
+ .AchievementDifficultyPips .AchievementDifficultyPipRow {
+   display: inline-flex;
+   gap: .25em
+ }
+ 
+ .AchievementDifficultyPips .AchievementDifficultyLabel {
+   color: var(--achievement-colour);
+   font-size: .9em;
+   line-height: 1.2;
+   white-space: nowrap
+ }
+ 
+ .AchievementDifficultyPips .AchievementDifficultyPip {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/307.css` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/css/307.css` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d)

#### 1. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L1-L3` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L1) · [Before (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L1-L3)

```diff
- .CharCustomisationBody {
-   display: flex;
-   flex-direction: column;
+ .SeasonPassRewardPreviewCharacter {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L8` → after: `L6-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L6-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L6-L23) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L8)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner {
+ .SeasonPassRewardPreviewCharacter .CharCustomisationPreview,
+ .SeasonPassRewardPreviewCharacter .CharCustomisationPreviewCanvas {
+   height: 100%;
+   outline: none;
+   width: 100%
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview {
+   --previewStageWidth: min(80vw, 22rem);
+   --previewStageHeight: min(50vh, 24rem);
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   max-width: min(90vw, 36rem)
+ }
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L11-L12` → after: `L26-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L26-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L26-L78) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L11-L12)

```diff
-   flex-grow: 1;
-   min-height: 0;
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: center
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader>span {
+   align-items: center;
+   border: 1px solid #101010;
+   display: flex;
+   font-size: .9rem;
+   gap: .4rem;
+   padding: .3rem .7rem
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader .SeasonPassRewardPreviewTier {
+   background-color: #ffb914;
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L14-L107` → after: `L80-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L80-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L80-L119) · [Before (L14-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L14-L107)

```diff
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper {
-   box-sizing: border-box;
-   flex-shrink: 0;
-   height: 100%;
-   isolation: isolate;
-   overflow-y: auto;
-   padding-bottom: calc(1rem + var(--menuFootClear, 0px));
-   scrollbar-gutter: stable;
-   width: 46rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSection {
-   content-visibility: auto;
- ... (78 more removed lines; see GitHub link above)
+   width: var(--previewStageWidth)
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage:before {
+   aspect-ratio: 1;
+   background: repeating-conic-gradient(rgba(255, 206, 91, .18) 0 9deg, transparent 9deg 22deg);
+   content: "";
+   left: 50%;
+   -webkit-mask: radial-gradient(circle closest-side, #000 20%, transparent);
+   mask: radial-gradient(circle closest-side, #000 20%, transparent);
+   pointer-events: none;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   width: 150%;
+   z-index: -1
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L109-L170` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L121-L127) · [Before (L109-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L109-L170)

```diff
-   padding-bottom: 1rem;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationActions .GoldButton {
-   flex: 1 1 10rem;
-   font-size: 1.1rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationActions .GoldButton .ButtonBody {
-   white-space: normal
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationGroup {
-   background-color: rgba(57, 73, 128, .4);
-   border: .3rem solid #394980;
- ... (46 more removed lines; see GitHub link above)
+   width: 60%
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon {
+   align-items: center;
+   display: flex;
+   font-size: 7rem;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L176` → after: `L133-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L133-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L133-L167) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L176)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart {
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewIcon .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
+   height: 100%;
+   object-fit: contain;
+   width: 100%
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect {
+   height: 8rem;
+   width: 100%
+ }
+ 
+ .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewProfileEffect .CharCustomPart {
+   height: 100%;
+   width: 100%
+ }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L181-L307` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L264-L282) · [Before (L181-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L181-L307)

```diff
-   padding-bottom: .3rem;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartIcon {
-   aspect-ratio: 1/1;
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: contain;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPart .EmoteCustomPartLabel {
-   color: #ffce5b;
-   font-size: 1rem;
-   text-align: center
- ... (111 more removed lines; see GitHub link above)
+   min-height: 12rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingCard {
+   display: flex;
+   flex-direction: column;
+   gap: .6rem;
+   padding: .9rem 1rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle {
+   font-size: 1.05rem;
+   font-weight: 900;
+   margin: 0;
+   text-shadow: -1px -1px 0 #101010, -1px 0 0 #101010, -1px 1px 0 #101010, 0 -1px 0 #101010, 0 0 0 #101010, 0 1px 0 #101010, 1px -1px 0 #101010, 1px 0 0 #101010, 1px 1px 0 #101010
+ }
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L311-L313` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L286-L288) · [Before (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L311-L313)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon .svg-inline--fa path:only-of-type,
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .LockedCosmeticIcon.svg-inline--fa path:only-of-type {
-   stroke: #2e3a66;
+ .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa path:only-of-type,
+ .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa path:only-of-type {
+   stroke: #101010;
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L319-L322` → after: `L294-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L294-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L294-L353) · [Before (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L319-L322)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon {
-   bottom: .3rem;
-   color: #fff;
-   font-size: 1.1rem;
+ .SeasonGifting .SeasonGiftingRoad {
+   --prize-card-height: 5rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadHeader {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .4rem .9rem
+ }
+ 
+ @media(hover:hover) {
+   .SeasonGifting .SeasonGiftingRoad:hover .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
+     visibility: visible
+   }
+ }
+ ... (44 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L324-L558` → after: `L355-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L355-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L355-L385) · [Before (L324-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L324-L558)

```diff
-   right: .3rem;
-   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon .svg-inline--fa,
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon .svg-inline--fa path:only-of-type,
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomPartWrapper .CharCustomPartColoursIcon.svg-inline--fa path:only-of-type {
-   stroke: #2e3a66;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
- }
- ... (219 more removed lines; see GitHub link above)
+   top: calc(100% + .45rem + 2px);
+   transform: translateX(calc(var(--gifting-fill)*-100%));
+   visibility: hidden;
+   z-index: 1
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal:after,
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal:before {
+   border-color: transparent;
+   border-style: solid;
+   content: "";
+   left: clamp(.75rem, var(--gifting-fill)*100%, 100% - .75rem);
+   position: absolute
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal:before {
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L567` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L395) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L567)

```diff
-   font-size: 1.2rem;
+   gap: .15rem;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L572-L574` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L399) · [Before (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L572-L574)

```diff
-   padding: .4rem .65rem;
-   position: absolute;
-   right: .4rem;
+   padding: 0;
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L578` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L403) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L578)

```diff
-   z-index: 1
+   width: 8.5rem
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L582-L588` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L407-L413) · [Before (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L582-L588)

```diff
-   .SavedOutfits .SavedOutfitDeleteButton:hover {
-     color: #f39898
-   }
- }
- 
- .SavedOutfits .SavedOutfitDeleteButton.pad-focused {
-   color: #f39898
+   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:hover .SeasonGiftingRoadCard {
+     background-color: #394980
+   }
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize.pad-focused .SeasonGiftingRoadCard {
+   background-color: #394980
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L592-L641` → after: `L417-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L417-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L417-L428) · [Before (L592-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L592-L641)

```diff
-   .SavedOutfits .SavedOutfitDeleteButton:active {
-     color: #f39898
-   }
- }
- 
- @media(pointer:coarse) {
-   .SavedOutfits .SavedOutfitDeleteButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(1.2rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
- }
- 
- @media(orientation:portrait)and (max-width:1200px) {
-   .SavedOutfits.CharCustomisationGroup .CharacterPresetsGrid.SavedOutfitsGrid {
-     padding-top: .5rem
- ... (34 more removed lines; see GitHub link above)
+   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:active .SeasonGiftingRoadCard {
+     background-color: #394980
+   }
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard {
+   align-items: flex-end;
+   background-color: #3c4b68;
+   border: 2px solid #101010;
+   box-sizing: border-box;
+   display: flex;
+   height: var(--prize-card-height);
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L643-L688` → after: `L430-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L430-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L430-L460) · [Before (L643-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L643-L688)

```diff
-   min-height: 10rem;
-   overflow: hidden
- }
- 
- .SavedOutfits .SavedOutfitCard.SavedOutfitCardEmpty {
-   color: #d2d2d2
- }
- 
- .SavedOutfits .SavedOutfitCard .SavedOutfitCardPicture {
-   font-size: 4rem;
-   isolation: isolate;
-   padding-bottom: .34em
- }
- 
- .SavedOutfits .SavedOutfitCard .SecondaryButton {
-   position: relative
- ... (30 more removed lines; see GitHub link above)
+   margin-bottom: .15rem;
+   position: relative;
+   width: 5.5rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard img {
+   height: 100%;
+   image-rendering: pixelated;
+   object-fit: contain;
+   object-position: bottom;
+   width: 100%
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard .SeasonGiftingRoadTier {
+   bottom: calc(100% + .25rem);
+   font-size: .8rem;
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L690-L696` → after: `L462-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L462-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L462-L524) · [Before (L690-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L690-L696)

```diff
-   margin: 1rem auto;
-   width: 8rem
- }
- 
- .RankLockedCosmeticPopup .RankLockedCosmeticPicture .CharCustomPart {
-   height: 85%;
-   width: 85%
+   position: absolute;
+   right: -.6rem;
+   top: -.6rem;
+   width: 1.5rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadName {
+   font-size: .85rem;
+   line-height: 1.15;
+   max-width: 100%;
+   text-align: center
+ }
+ 
+ .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadAmount {
+   color: #d2d2d2;
+   font-size: .8rem;
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L798-L799` → after: `L626-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L626-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L626-L700) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L798-L799)

```diff
- .CharCustomisationPiecePanel {
-   align-items: center;
+ .SeasonPassHyperUpsell {
+   align-items: center;
+   display: flex;
+   gap: .75rem;
+   min-width: 0
+ }
+ 
+ .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
+   color: #ffd572;
+   font-size: .85rem;
+   font-weight: 800;
+   max-width: 12rem;
+   text-align: right
+ }
+ 
+ .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonWrapper {
+ ... (59 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L801-L808` → after: `L702-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L702-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L702-L790) · [Before (L801-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L801-L808)

```diff
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   max-height: 100%;
-   padding: .5rem
- }
- 
- .CharCustomisationPiecePanel .CharCustomisationPiecePanelIcon {
+   color: #fff;
+   display: flex;
+   font-size: .8rem;
+   font-weight: 900;
+   height: 1.5rem;
+   justify-content: center;
+   min-width: 1.5rem;
+   padding: 0 .25rem;
+   pointer-events: none;
+   position: absolute;
+   right: -.6rem;
+   top: -.6rem;
+   z-index: 3
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard {
+ ... (73 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L811-L841` → after: `L793-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L793-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L793-L801) · [Before (L811-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L811-L841)

```diff
-   font-size: 1.6rem
- }
- 
- .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours {
-   display: flex;
-   flex-direction: column;
-   gap: .4rem;
-   min-height: 0;
-   overflow-y: auto;
-   padding: .2rem;
-   scrollbar-color: #3c4b68 transparent;
-   scrollbar-width: thin
- }
- 
- .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours::-webkit-scrollbar {
-   height: 6px;
- ... (15 more removed lines; see GitHub link above)
+   font-size: 1.1rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize {
+   align-items: center;
+   background: none;
+   border: none;
+   border-radius: 0;
+   color: #fff;
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/307.css` (Changed code · before: `L844-L868` → after: `L805-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5dR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-e1fac8bb80178a21f758b7e79184e686fee9eba628777d00833db2da74f6bc5d) · [After (L805-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/307.css#L805-L889) · [Before (L844-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/307.css#L844-L868)

```diff
-   height: 2.6rem;
-   padding: 0;
-   transition: transform .15s;
-   width: 2.6rem
- }
- 
- @media(hover:hover) {
-   .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption:hover {
-     transform: scale(1.1)
-   }
- }
- 
- .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption.pad-focused {
-   transform: scale(1.1)
- }
- 
- ... (9 more removed lines; see GitHub link above)
+   font-size: 1rem;
+   justify-content: center;
+   margin: 0;
+   min-height: 1.6rem;
+   min-width: 1.6rem;
+   padding: 0
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize.SeasonGiftingRowCrown {
+   color: #ffb914;
+   font-size: 1.1rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:focus-visible,
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:hover {
+   background-color: hsla(0, 0%, 100%, .12)
+ ... (69 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/359.css` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/css/359.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-601b4ce69d07b68876049e5f917280f9ac5822e2c4aa2614e9ff6345eb617e0a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/359.css` (Changed code · before: `L1` → after: `L1-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-601b4ce69d07b68876049e5f917280f9ac5822e2c4aa2614e9ff6345eb617e0aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-601b4ce69d07b68876049e5f917280f9ac5822e2c4aa2614e9ff6345eb617e0a) · [After (L1-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/359.css#L1-L104) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/359.css#L1)

```diff
- .BloxdInformation {
+ @keyframes rainbowShimmer {
+   0% {
+     transform: translateX(0)
+   }
+ 
+   to {
+     transform: translateX(88.88889%)
+   }
+ }
+ 
+ @keyframes rainbowShimmerPosition {
+   to {
+     background-position: -200% 0
+   }
+ }
+ 
+ ... (88 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/359.css` (Changed code · before: `L4-L7` → after: `L140-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-601b4ce69d07b68876049e5f917280f9ac5822e2c4aa2614e9ff6345eb617e0aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-601b4ce69d07b68876049e5f917280f9ac5822e2c4aa2614e9ff6345eb617e0a) · [After (L140-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/359.css#L140-L165) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/359.css#L4-L7)

```diff
-   gap: 2rem
- }
- 
- .BloxdInformation .BloxdInformationSectionList {
+   gap: 1rem;
+   max-width: max(72rem, 1000px);
+   min-height: 0;
+   overflow-y: auto;
+   padding: 1.5rem 2rem 1rem;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin;
+   width: 100%
+ }
+ 
+ .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
+ }
+ 
+ .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-track {
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/359.css` (Changed code · before: `L10-L38` → after: `L168-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-601b4ce69d07b68876049e5f917280f9ac5822e2c4aa2614e9ff6345eb617e0aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-601b4ce69d07b68876049e5f917280f9ac5822e2c4aa2614e9ff6345eb617e0a) · [After (L168-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/359.css#L168-L206) · [Before (L10-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/359.css#L10-L38)

```diff
-   gap: .5rem;
-   width: 100%
- }
- 
- .BloxdInformation .BloxdInformationContentWrapper {
-   text-align: justify;
-   text-justify: inter-word;
-   user-select: text;
-   -moz-user-select: text;
-   -webkit-user-select: text;
-   -ms-user-select: text;
-   white-space: pre-line
- }
- 
- .BloxdInformation .BloxdInformationText {
-   border-top: 1px solid #a4a4a4;
- ... (13 more removed lines; see GitHub link above)
+   gap: .6rem 1rem
+ }
+ 
+ .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader:empty {
+   display: none
+ }
+ 
+ .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader .AchievementsMenuClaimAll {
+   font-size: max(1rem, 12px);
+   overflow: visible
+ }
+ 
+ @media(pointer:coarse) {
+   .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader .AchievementsMenuClaimAll:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589)

#### 1. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L598` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L614) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L598)

```diff
-   html.HomeDesign-H37.HomeDesign-H35.HomeDesign-H33.HomeDesign-H31.HomeDesign-H29.HomeDesign-H28.HomeDesign-H27.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17 .EverythingMenuBar … [truncated]
+   html.HomeDesign-H37.HomeDesign-H35.HomeDesign-H33.HomeDesign-H31.HomeDesign-H29.HomeDesign-H28.HomeDesign-H27.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17 .EverythingMenuBar … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/103.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/103.js` (215 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L4)

```diff
-   9763: (OO, DO, MO) => {
+   9932: (ee, Pe, Ne) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L6)

```diff
-       d: () => SO
+       b: () => qe
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8)

```diff
-     var TO = MO(9768);
+     var Me = Ne(9936);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L22-L23)

```diff
-       for (const MO of TO.i) DO((0, TO.q)(MO), (0, TO.p)(MO));
-       for (let MO = 0; MO < TO.e; MO++) DO((0, TO.m)(MO), (0, TO.l)(MO));
+       for (const Ne of Me.d) Pe((0, Me.s)(Ne), (0, Me.p)(Ne));
+       for (let Ne = 0; Ne < Me.c; Ne++) Pe((0, Me.l)(Ne), (0, Me.i)(Ne));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L27)

```diff
-   9737: (OO, DO, MO) => {
+   9908: (ee, Pe, Ne) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L31-L34` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L30-L34) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L31-L34)

```diff
-       e: () => aO,
-       i: () => QO,
-       l: () => uO,
-       m: () => xO
+       g: () => le,
+       j: () => se,
+       k: () => Qe,
+       o: () => te,
+       s: () => ue
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L36-L38` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L36-L38) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L36-L38)

```diff
-     var TO = MO(390),
-       SO = MO(664),
-       HO = MO(395);
+     var Me = Ne(459),
+       qe = Ne(746),
+       ye = Ne(465);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L42)

```diff
-       return "" === DO ? OO : `${OO} ${DO}`
+       return "" === Pe ? ee : `${ee} ${Pe}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L46)

```diff
-       const HO = OO.replace((0, TO.Ud)(DO.material), (0, TO.Ud)(MO));
+       const ye = ee.replace((0, Me.xd)(Pe.material), (0, Me.xd)(Ne));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L48-L50` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L48-L50) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L48-L50)

```diff
-       const IO = (0, TO.Ud)(DO.kind);
-       if (!HO.includes(IO)) throw new Error(`Cannot name assets for "${uO(MO,SO)}": "${HO}" has no "${IO}" to replace`);
-       return HO.replace(IO, (0, TO.Ud)(SO))
+       const Ye = (0, Me.xd)(Pe.kind);
+       if (!ye.includes(Ye)) throw new Error(`Cannot name assets for "${te(Ne,qe)}": "${ye}" has no "${Ye}" to replace`);
+       return ye.replace(Ye, (0, Me.xd)(qe))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L65-L66` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L65-L66) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L65-L66)

```diff
-       materials: HO.m,
-       kinds: HO.i.map((OO => OO.trimStart())),
+       materials: ye.l,
+       kinds: ye.k.map((ee => ee.trimStart())),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L82)

```diff
-         translationKey: `item:${(0,TO.Qd)(OO)}`
+         translationKey: `item:${(0,Me.td)(ee)}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L88)

```diff
-         kinds: SO.e,
+         kinds: qe.b,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L113-L114` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L113-L114) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L113-L114)

```diff
-         materials: HO.p,
-         kinds: ["Shard", "Sword", "Bow", "Crossbow", "Crossbow Charged", "Spear", "Dagger", "Club", "Mace", "Whip", "Staff", ...SO.e],
+         materials: ye.m,
+         kinds: ["Shard", "Sword", "Bow", "Crossbow", "Crossbow Charged", "Spear", "Dagger", "Club", "Mace", "Whip", "Staff", ...qe.b],
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L119)

```diff
-             kind: null !== (DO = PO[OO]) && void 0 !== DO ? DO : OO
+             kind: null !== (Pe = he[ee]) && void 0 !== Pe ? Pe : ee
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L131)

```diff
-   9572: (OO, DO, MO) => {
+   9731: (ee, Pe, Ne) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L139` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L137-L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L139)

```diff
-       q: () => sO
+       t: () => ze,
+       u: () => ke,
+       y: () => je
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L141-L150` → after: `L141-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L141-L150) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L141-L150)

```diff
-     var TO = MO(390),
-       SO = MO(9620),
-       HO = MO(9668),
-       IO = MO(9579),
-       uO = MO(9601),
-       kO = MO(9731),
-       aO = MO(9737),
-       QO = MO(9746),
-       LO = MO(9755),
-       gO = MO(9763);
+     var Me = Ne(459),
+       qe = Ne(9787),
+       ye = Ne(9818),
+       Ye = Ne(9736),
+       te = Ne(9764),
+       le = Ne(9896),
+       se = Ne(9908),
+       Qe = Ne(9911),
+       xe = Ne(9917),
+       Re = Ne(9932);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L680)

```diff
-           Ox: [15, 15, 15],
+           mu: [15, 15, 15],
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L699` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L699) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L699)

```diff
-           Ox: [15, 14, 11],
+           mu: [15, 14, 11],
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2081` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2081) · [Before (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2081)

```diff
-         ...(0, kO.d)("Bowl of Cranberries", {
+         ...(0, le.e)("Bowl of Cranberries", {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2133` → after: `L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2133) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2133)

```diff
-           Ox: [4, 11, 11],
+           mu: [4, 11, 11],
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2208` → after: `L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2208) · [Before (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2208)

```diff
-           Ox: [12, 7, 2]
+           mu: [12, 7, 2]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2365` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2365) · [Before (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2365)

```diff
-         ...(0, uO.D)((OO => `${OO} Kart`), {
+         ...(0, te.F)((ee => `${ee} Kart`), {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2367` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2367) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2367)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}Kart`
+             translationKey: `item:${(0,Me.td)(ee)}Kart`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2369-L2370` → after: `L2369-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2369-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2369-L2370) · [Before (L2369-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2369-L2370)

```diff
-           textureInfo: OO => `${(0,TO.Ud)(OO)}_kart`,
-           heldItemGlb: OO => `${OO} Kart Item`,
+           textureInfo: ee => `${(0,Me.xd)(ee)}_kart`,
+           heldItemGlb: ee => `${ee} Kart Item`,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2376-L2378` → after: `L2376-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2376-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2376-L2378) · [Before (L2376-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2376-L2378)

```diff
-         ...(0, uO.D)((OO => `INTERNAL_MESH_${OO} Kart`), {
-           textureInfo: OO => `${(0,TO.Ud)(OO)}_kart`,
-           heldItemGlb: OO => `${OO} Kart`,
+         ...(0, te.F)((ee => `INTERNAL_MESH_${ee} Kart`), {
+           textureInfo: ee => `${(0,Me.xd)(ee)}_kart`,
+           heldItemGlb: ee => `${ee} Kart`,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2805` → after: `L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2805) · [Before (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2805)

```diff
-         ...(0, kO.g)("Wood Bow", {
+         ...(0, le.i)("Wood Bow", {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2824` → after: `L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2824) · [Before (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2824)

```diff
-         ...(0, kO.g)("Stone Bow", {
+         ...(0, le.i)("Stone Bow", {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2843` → after: `L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2843) · [Before (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2843)

```diff
-         ...(0, kO.g)("Iron Bow", {
+         ...(0, le.i)("Iron Bow", {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2862` → after: `L2862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2862) · [Before (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2862)

```diff
-         ...(0, kO.g)("Gold Bow", {
+         ...(0, le.i)("Gold Bow", {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2881` → after: `L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2881) · [Before (L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2881)

```diff
-         ...(0, kO.g)("Diamond Bow", {
+         ...(0, le.i)("Diamond Bow", {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2900` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2900) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2900)

```diff
-         ...(0, kO.g)("Wood Crossbow", {
+         ...(0, le.i)("Wood Crossbow", {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2918` → after: `L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2918) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2918)

```diff
-         ...(0, kO.g)("Stone Crossbow", {
+         ...(0, le.i)("Stone Crossbow", {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2936` → after: `L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2936) · [Before (L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2936)

```diff
-         ...(0, kO.g)("Iron Crossbow", {
+         ...(0, le.i)("Iron Crossbow", {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2954` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2954) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2954)

```diff
-         ...(0, kO.g)("Gold Crossbow", {
+         ...(0, le.i)("Gold Crossbow", {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L2972` → after: `L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R2972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L2972) · [Before (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L2972)

```diff
-         ...(0, kO.g)("Diamond Crossbow", {
+         ...(0, le.i)("Diamond Crossbow", {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L3076` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L3076) · [Before (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L3076)

```diff
-         ...(0, kO.n)("Compass", {
+         ...(0, le.s)("Compass", {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5306` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5306) · [Before (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5306)

```diff
-         ...(0, kO.r)("AK-47", {
+         ...(0, le.u)("AK-47", {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5309` → after: `L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5309) · [Before (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5309)

```diff
-         ...(0, kO.r)("M16", {
+         ...(0, le.u)("M16", {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5312` → after: `L5312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5312) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5312)

```diff
-         ...(0, kO.r)("MP40", {
+         ...(0, le.u)("MP40", {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5315` → after: `L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5315) · [Before (L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5315)

```diff
-         ...(0, kO.r)("TAR-21", {
+         ...(0, le.u)("TAR-21", {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5318` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5318) · [Before (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5318)

```diff
-         ...(0, kO.r)("M1911", {
+         ...(0, le.u)("M1911", {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5321` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5321) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5321)

```diff
-         ...(0, kO.r)("One Shot Pistol", {
+         ...(0, le.u)("One Shot Pistol", {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5326` → after: `L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5326) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5326)

```diff
-         ...(0, kO.r)("Double Barrel", {
+         ...(0, le.u)("Double Barrel", {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5330` → after: `L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5330) · [Before (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5330)

```diff
-         ...(0, kO.r)("AWP", {
+         ...(0, le.u)("AWP", {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5333` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5333) · [Before (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5333)

```diff
-         ...(0, kO.r)("Deagle", {
+         ...(0, le.u)("Deagle", {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5336` → after: `L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5336) · [Before (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5336)

```diff
-         ...(0, kO.r)("Striker-12", {
+         ...(0, le.u)("Striker-12", {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5339) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5339)

```diff
-         ...(0, kO.r)("VSR", {
+         ...(0, le.u)("VSR", {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5342` → after: `L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5342) · [Before (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5342)

```diff
-         ...(0, kO.r)("DMR", {
+         ...(0, le.u)("DMR", {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5345)

```diff
-         ...(0, kO.r)("Minigun", {
+         ...(0, le.u)("Minigun", {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5348)

```diff
-         ...(0, kO.r)("FMR", {
+         ...(0, le.u)("FMR", {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5351` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5351) · [Before (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5351)

```diff
-         ...(0, kO.r)("SKAR", {
+         ...(0, le.u)("SKAR", {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5354` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5354) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5354)

```diff
-         ...(0, kO.r)("Block-19", {
+         ...(0, le.u)("Block-19", {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5357` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5357) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5357)

```diff
-         ...(0, kO.r)("Mini Izu", {
+         ...(0, le.u)("Mini Izu", {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5360` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5360) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5360)

```diff
-         ...(0, kO.r)("GPMG", {
+         ...(0, le.u)("GPMG", {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5483` → after: `L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5483) · [Before (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5483)

```diff
-         ...(0, uO.D)((OO => `${OO} Balloon`), {
+         ...(0, te.F)((ee => `${ee} Balloon`), {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5485` → after: `L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5485) · [Before (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5485)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}Balloon`
+             translationKey: `item:${(0,Me.td)(ee)}Balloon`
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5487-L5488` → after: `L5487-L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5487-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5487-L5488) · [Before (L5487-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5487-L5488)

```diff
-           textureInfo: OO => `${(0,TO.Ud)(OO)}_balloon`,
-           heldItemGlb: OO => `${OO} Balloon Item`,
+           textureInfo: ee => `${(0,Me.xd)(ee)}_balloon`,
+           heldItemGlb: ee => `${ee} Balloon Item`,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5497-L5499` → after: `L5497-L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5497-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5497-L5499) · [Before (L5497-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5497-L5499)

```diff
-         ...(0, uO.D)((OO => `INTERNAL_MESH_${OO} Balloon`), {
-           textureInfo: OO => `${(0,TO.Ud)(OO)}_balloon`,
-           heldItemGlb: OO => `${OO} Balloon`,
+         ...(0, te.F)((ee => `INTERNAL_MESH_${ee} Balloon`), {
+           textureInfo: ee => `${(0,Me.xd)(ee)}_balloon`,
+           heldItemGlb: ee => `${ee} Balloon`,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5505) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5505)

```diff
-         ...(0, uO.D)((OO => `${OO} Popup Tower`), {
+         ...(0, te.F)((ee => `${ee} Popup Tower`), {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5507)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}PopupTower`
+             translationKey: `item:${(0,Me.td)(ee)}PopupTower`
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5509` → after: `L5509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5509) · [Before (L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5509)

```diff
-           textureInfo: OO => `${(0,TO.Ud)(OO)}_popup_tower`,
+           textureInfo: ee => `${(0,Me.xd)(ee)}_popup_tower`,
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5518` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5518) · [Before (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5518)

```diff
-         ...(0, uO.D)((OO => `${OO} Paintball Gun`), {
+         ...(0, te.F)((ee => `${ee} Paintball Gun`), {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5520) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5520)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}PaintballGun`
+             translationKey: `item:${(0,Me.td)(ee)}PaintballGun`
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5522) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5522)

```diff
-           textureInfo: OO => `${(0,TO.Ud)(OO)}_paintball_gun`,
+           textureInfo: ee => `${(0,Me.xd)(ee)}_paintball_gun`,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5535` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5535) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5535)

```diff
-         ...(0, uO.D)((OO => `${OO} Paintball`), {
+         ...(0, te.F)((ee => `${ee} Paintball`), {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5537` → after: `L5537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5537) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5537)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}Paintball`
+             translationKey: `item:${(0,Me.td)(ee)}Paintball`
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5539` → after: `L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5539) · [Before (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5539)

```diff
-           textureInfo: OO => `${(0,TO.Ud)(OO)}_paintball`,
+           textureInfo: ee => `${(0,Me.xd)(ee)}_paintball`,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5548` → after: `L5548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5548) · [Before (L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5548)

```diff
-         ...(0, uO.D)((OO => `${OO} Heavy Paintball Gun`), {
+         ...(0, te.F)((ee => `${ee} Heavy Paintball Gun`), {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5550) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5550)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}HeavyPaintballGun`
+             translationKey: `item:${(0,Me.td)(ee)}HeavyPaintballGun`
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5552` → after: `L5552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5552) · [Before (L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5552)

```diff
-           textureInfo: OO => `${(0,TO.Ud)(OO)}_heavy_paintball_gun`,
+           textureInfo: ee => `${(0,Me.xd)(ee)}_heavy_paintball_gun`,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5565) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5565)

```diff
-         ...(0, uO.D)((OO => `${OO} Paintball Explosive Item`), {
+         ...(0, te.F)((ee => `${ee} Paintball Explosive Item`), {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5567) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5567)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}PaintballExplosive`
+             translationKey: `item:${(0,Me.td)(ee)}PaintballExplosive`
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5569` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5569) · [Before (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5569)

```diff
-           textureInfo: OO => `explosive_paint_${(0,TO.Ud)(OO)}`,
+           textureInfo: ee => `explosive_paint_${(0,Me.xd)(ee)}`,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5578` → after: `L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5578) · [Before (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5578)

```diff
-         ...(0, uO.D)((OO => `${OO} Sticky Paintball Explosive Item`), {
+         ...(0, te.F)((ee => `${ee} Sticky Paintball Explosive Item`), {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5580` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5580) · [Before (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5580)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}StickyPaintballExplosive`
+             translationKey: `item:${(0,Me.td)(ee)}StickyPaintballExplosive`
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5582` → after: `L5582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5582) · [Before (L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5582)

```diff
-           textureInfo: OO => `explosive_paint_sticky_${(0,TO.Ud)(OO)}`,
+           textureInfo: ee => `explosive_paint_sticky_${(0,Me.xd)(ee)}`,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5591) · [Before (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5591)

```diff
-         ...(0, uO.D)((OO => `${OO} Seeking Paintball Explosive Item`), {
+         ...(0, te.F)((ee => `${ee} Seeking Paintball Explosive Item`), {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5593` → after: `L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5593) · [Before (L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5593)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}SeekingPaintballExplosive`
+             translationKey: `item:${(0,Me.td)(ee)}SeekingPaintballExplosive`
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5595) · [Before (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5595)

```diff
-           textureInfo: OO => `explosive_paint_seeking_${(0,TO.Ud)(OO)}`,
+           textureInfo: ee => `explosive_paint_seeking_${(0,Me.xd)(ee)}`,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5604` → after: `L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5604) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5604)

```diff
-         ...(0, uO.D)((OO => `${OO} Quick Paintball Explosive Item`), {
+         ...(0, te.F)((ee => `${ee} Quick Paintball Explosive Item`), {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5606` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5606) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5606)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}QuickPaintballExplosive`
+             translationKey: `item:${(0,Me.td)(ee)}QuickPaintballExplosive`
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5608)

```diff
-           textureInfo: OO => `explosive_paint_quick_${(0,TO.Ud)(OO)}`,
+           textureInfo: ee => `explosive_paint_quick_${(0,Me.xd)(ee)}`,
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5617` → after: `L5617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5617) · [Before (L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5617)

```diff
-         ...(0, kO.m)((OO => `${OO} Paint Bow`), {
+         ...(0, le.q)((ee => `${ee} Paint Bow`), {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5619` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5619) · [Before (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5619)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}PaintBow`
+             translationKey: `item:${(0,Me.td)(ee)}PaintBow`
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5621-L5622` → after: `L5621-L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5621-L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5621-L5622) · [Before (L5621-L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5621-L5622)

```diff
-           textureName: OO => `${(0,TO.Ud)(OO)}_paint_bow`,
-           rootMetaDesc: OO => `${OO} Paint Bow|meta|charging1`,
+           textureName: ee => `${(0,Me.xd)(ee)}_paint_bow`,
+           rootMetaDesc: ee => `${ee} Paint Bow|meta|charging1`,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5635` → after: `L5635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5635) · [Before (L5635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5635)

```diff
-         ...(0, kO.s)(),
+         ...(0, le.y)(),
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5649-L5650` → after: `L5649-L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5649-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5649-L5650) · [Before (L5649-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5649-L5650)

```diff
-         ...(0, kO.e)(),
-         ...(0, kO.g)("Timed Spike Bomb", {
+         ...(0, le.f)(),
+         ...(0, le.i)("Timed Spike Bomb", {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5820` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5820) · [Before (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5820)

```diff
-         ...(0, uO.D)((OO => `${OO} Firecracker`), {
+         ...(0, te.F)((ee => `${ee} Firecracker`), {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5822` → after: `L5822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5822) · [Before (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5822)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}Firecracker`
+             translationKey: `item:${(0,Me.td)(ee)}Firecracker`
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5824` → after: `L5824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5824) · [Before (L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5824)

```diff
-           textureInfo: OO => `firecracker_${(0,TO.Ud)(OO)}`,
+           textureInfo: ee => `firecracker_${(0,Me.xd)(ee)}`,
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5862` → after: `L5862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5862) · [Before (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5862)

```diff
-         ...(0, uO.D)((OO => `${OO} Firecracker Pebble`), {
+         ...(0, te.F)((ee => `${ee} Firecracker Pebble`), {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5864` → after: `L5864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5864) · [Before (L5864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5864)

```diff
-             translationKey: `item:${(0,TO.Qd)(OO)}FirecrackerPebble`
+             translationKey: `item:${(0,Me.td)(ee)}FirecrackerPebble`
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L5866` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L5866) · [Before (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L5866)

```diff
-           textureInfo: OO => `firecracker_pebble_${(0,TO.Ud)(OO)}`,
+           textureInfo: ee => `firecracker_pebble_${(0,Me.xd)(ee)}`,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8632` → after: `L8632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8632) · [Before (L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8632)

```diff
-         ...(0, kO.k)("Wood Clock", "clock_wood", {
+         ...(0, le.m)("Wood Clock", "clock_wood", {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8644` → after: `L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8644) · [Before (L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8644)

```diff
-         ...(0, kO.k)("Gold Clock", "clock_gold", {
+         ...(0, le.m)("Gold Clock", "clock_gold", {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8819` → after: `L8819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8819) · [Before (L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8819)

```diff
-           Ox: [12, 7, 2]
+           mu: [12, 7, 2]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8822` → after: `L8822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8822) · [Before (L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8822)

```diff
-     for (const yO of aO.m)
+     for (const De of se.s)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8827-L8828` → after: `L8827-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8827-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8827-L8828) · [Before (L8827-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8827-L8828)

```diff
-             SO = (0, aO.l)(OO, DO);
-           if (PO[SO]) throw new Error(`Item family "${yO.name}" would overwrite the existing item "${SO}"`);
+             qe = (0, se.o)(ee, Pe);
+           if (he[qe]) throw new Error(`Item family "${De.name}" would overwrite the existing item "${qe}"`);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8830` → after: `L8830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8830) · [Before (L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8830)

```diff
-               displayName: null !== (XO = null === (pO = yO.displayName) || void 0 === pO ? void 0 : pO.call(yO, SO)) && void 0 !== XO ? XO : SO
+               displayName: null !== (He = null === (Xe = De.displayName) || void 0 === Xe ? void 0 : Xe.call(De, qe)) && void 0 !== He ? He : qe
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8834-L8835` → after: `L8834-L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8834-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8834-L8835) · [Before (L8834-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8834-L8835)

```diff
-             if (!yO.metadata) throw new Error(`Item family "${yO.name}" declares neither inheritsFrom nor metadata`);
-             const OO = (0, TO.Ud)(SO);
+             if (!De.metadata) throw new Error(`Item family "${De.name}" declares neither inheritsFrom nor metadata`);
+             const ee = (0, Me.xd)(qe);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8844-L8847` → after: `L8844-L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8844-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8844-L8847) · [Before (L8844-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8844-L8847)

```diff
-           const uO = (0, aO.l)(MO.material, MO.kind);
-           if (!PO[uO]) throw new Error(`Item family "${yO.name}" inherits "${SO}" from "${uO}", which is not registered`);
-           for (const TO of aO.b) {
-             const IO = PO[`${uO}${TO}`];
+           const te = (0, se.o)(Ne.material, Ne.kind);
+           if (!he[te]) throw new Error(`Item family "${De.name}" inherits "${qe}" from "${te}", which is not registered`);
+           for (const Me of se.c) {
+             const Ye = he[`${te}${Me}`];
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8849` → after: `L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8849) · [Before (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8849)

```diff
-             const kO = (0, aO.c)(IO.textureInfo, MO, OO, DO),
+             const le = (0, se.g)(Ye.textureInfo, Ne, ee, Pe),
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8856` → after: `L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8856) · [Before (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8856)

```diff
-             IO.rootMetaDesc && (QO.rootMetaDesc = IO.rootMetaDesc.replace(uO, SO)), PO[`${SO}${TO}`] = QO
+             Ye.rootMetaDesc && (Qe.rootMetaDesc = Ye.rootMetaDesc.replace(te, qe)), he[`${qe}${Me}`] = Qe
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8874` → after: `L8874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8874) · [Before (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8874)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8877` → after: `L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8877) · [Before (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8877)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8880` → after: `L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8880) · [Before (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8880)

```diff
-       textureInfo: (0, TO.Ud)(yO),
+       textureInfo: (0, Me.xd)(De),
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8890` → after: `L8890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8890) · [Before (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8890)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8893` → after: `L8893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8893) · [Before (L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8893)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8896` → after: `L8896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8896) · [Before (L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8896)

```diff
-       textureInfo: (0, TO.Ud)(yO),
+       textureInfo: (0, Me.xd)(De),
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8911` → after: `L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8911) · [Before (L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8911)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8914` → after: `L8914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8914) · [Before (L8914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8914)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8960` → after: `L8960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8960) · [Before (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8960)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8963` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8963) · [Before (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8963)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8983` → after: `L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8983) · [Before (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8983)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L8986` → after: `L8986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R8986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L8986) · [Before (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L8986)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9007` → after: `L9007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9007) · [Before (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9007)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9010` → after: `L9010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9010) · [Before (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9010)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9044` → after: `L9044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9044) · [Before (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9044)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9047` → after: `L9047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9047) · [Before (L9047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9047)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9063` → after: `L9063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9063) · [Before (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9063)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9066` → after: `L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9066) · [Before (L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9066)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9093` → after: `L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9093) · [Before (L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9093)

```diff
-     for (const yO of [2, 3, 4, 5, 6, 7, 8, 9, 10]) PO[`Core Tier ${yO}`] = {
+     for (const De of [2, 3, 4, 5, 6, 7, 8, 9, 10]) he[`Core Tier ${De}`] = {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9095` → after: `L9095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9095) · [Before (L9095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9095)

```diff
-         translationKey: `item:coreTier${yO}`
+         translationKey: `item:coreTier${De}`
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9098` → after: `L9098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9098) · [Before (L9098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9098)

```diff
-         translationKey: `item:coreTier${yO}Description`
+         translationKey: `item:coreTier${De}Description`
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9101` → after: `L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9101) · [Before (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9101)

```diff
-       textureInfo: `core_tier_${Math.min(yO,5)}`,
+       textureInfo: `core_tier_${Math.min(De,5)}`,
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9127` → after: `L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9127) · [Before (L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9127)

```diff
-       ]) PO[`Voltplate ${yO}`] = {
+       ]) he[`Voltplate ${De}`] = {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9129` → after: `L9129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9129) · [Before (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9129)

```diff
-         translationKey: `item:voltplate${yO}`
+         translationKey: `item:voltplate${De}`
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9132` → after: `L9132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9132) · [Before (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9132)

```diff
-         translationKey: `item:voltplate${yO}Description`
+         translationKey: `item:voltplate${De}Description`
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9135` → after: `L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9135) · [Before (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9135)

```diff
-       textureInfo: `voltplate_${yO.toLowerCase()}`,
+       textureInfo: `voltplate_${De.toLowerCase()}`,
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9142-L9144` → after: `L9142-L9144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9142-L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9142-L9144) · [Before (L9142-L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9142-L9144)

```diff
-     for (const yO of LO.i)
-       for (const OO of LO.n) {
-         const DO = (0, LO.u)(yO, OO);
+     for (const De of xe.e)
+       for (const ee of xe.k) {
+         const Pe = (0, xe.p)(De, ee);
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9147` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9147) · [Before (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9147)

```diff
-             translationKey: `item:${(0,TO.Qd)(DO)}`
+             translationKey: `item:${(0,Me.td)(Pe)}`
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9150` → after: `L9150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9150) · [Before (L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9150)

```diff
-             translationKey: `item:sword${OO}Description`
+             translationKey: `item:sword${ee}Description`
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9153` → after: `L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9153) · [Before (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9153)

```diff
-           textureInfo: (0, TO.Ud)(DO),
+           textureInfo: (0, Me.xd)(Pe),
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9197` → after: `L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9197) · [Before (L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9197)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9200` → after: `L9200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9200) · [Before (L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9200)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9216` → after: `L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9216) · [Before (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9216)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9219` → after: `L9219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9219) · [Before (L9219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9219)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9229` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9229) · [Before (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9229)

```diff
-     for (const yO of [11, 12, 13, 14, 15]) PO[`Core Tier ${yO}`] = {
+     for (const De of [11, 12, 13, 14, 15]) he[`Core Tier ${De}`] = {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9231` → after: `L9231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9231) · [Before (L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9231)

```diff
-         translationKey: `item:coreTier${yO}`
+         translationKey: `item:coreTier${De}`
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9234` → after: `L9234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9234) · [Before (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9234)

```diff
-         translationKey: `item:coreTier${yO}Description`
+         translationKey: `item:coreTier${De}Description`
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9248` → after: `L9248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9248) · [Before (L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9248)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9251` → after: `L9251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9251) · [Before (L9251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9251)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9267` → after: `L9267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9267) · [Before (L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9267)

```diff
-       ]) PO[`Nova ${yO}`] = {
+       ]) he[`Nova ${De}`] = {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9269` → after: `L9269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9269) · [Before (L9269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9269)

```diff
-         translationKey: `item:nova${yO}`
+         translationKey: `item:nova${De}`
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9272` → after: `L9272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9272) · [Before (L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9272)

```diff
-         translationKey: `item:nova${yO}Description`
+         translationKey: `item:nova${De}Description`
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9275` → after: `L9275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9275) · [Before (L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9275)

```diff
-       textureInfo: `nova_${yO.toLowerCase()}`,
+       textureInfo: `nova_${De.toLowerCase()}`,
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9313` → after: `L9313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9313) · [Before (L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9313)

```diff
-     for (const yO of ["Pig", "Cow", "Sheep", "Deer", "Stag"]) PO[`Caged ${yO}`] = {
+     for (const De of ["Pig", "Cow", "Sheep", "Deer", "Stag"]) he[`Caged ${De}`] = {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9315` → after: `L9315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9315) · [Before (L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9315)

```diff
-         translationKey: `item:caged${yO}`
+         translationKey: `item:caged${De}`
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9365` → after: `L9365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9365) · [Before (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9365)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9368` → after: `L9368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9368) · [Before (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9368)

```diff
-         translationKey: `item:${iO}Description`
+         translationKey: `item:${Je}Description`
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9392` → after: `L9392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9392) · [Before (L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9392)

```diff
-     for (const [yO, iO] of Object.entries((0, gO.d)())) PO[yO] = iO;
+     for (const [De, Je] of Object.entries((0, Re.b)())) he[De] = Je;
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9404` → after: `L9404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9404) · [Before (L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9404)

```diff
-         translationKey: `item:${iO}`
+         translationKey: `item:${Je}`
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9408` → after: `L9408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9408) · [Before (L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9408)

```diff
-       heldItemGlb: `${yO} Item`,
+       heldItemGlb: `${De} Item`,
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9412` → after: `L9412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9412) · [Before (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9412)

```diff
-     }, PO[`INTERNAL_MESH_${yO}`] = {
+     }, he[`INTERNAL_MESH_${De}`] = {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9422` → after: `L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9422) · [Before (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9422)

```diff
-       return [...OO, ...(0, aO.i)(aO.m, DO)].map((OO => RO[OO].id))
+       return [...ee, ...(0, se.k)(se.s, Pe)].map((ee => ze[ee].id))
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9429-L9430` → after: `L9429-L9430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9429-L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9429-L9430) · [Before (L9429-L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9429-L9430)

```diff
-     let UO = Object.values(IO.j).reduce(((OO, DO) => Math.max(OO, DO.id)), 0) + 1;
-     for (const yO in PO) PO[yO].id = UO, PO[yO].name = yO, PO[UO] = PO[yO], (0, SO.i)(PO, PO[yO]), ++UO;
+     let Ze = Object.values(Ye.e).reduce(((ee, Pe) => Math.max(ee, Pe.id)), 0) + 1;
+     for (const De in he) he[De].id = Ze, he[De].name = De, he[Ze] = he[De], (0, qe.k)(he, he[De]), ++Ze;
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9435` → after: `L9435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9435) · [Before (L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9435)

```diff
-       sO[yO] = null !== (AO = sO[OO.id]) && void 0 !== AO ? AO : new HO.f(OO)
+       je[De] = null !== (Ke = je[ee.id]) && void 0 !== Ke ? Ke : new ye.i(ee)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9438` → after: `L9438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9438) · [Before (L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9438)

```diff
-       jO = [IO.j, sO].flatMap(Object.entries);
+       We = [Ye.e, je].flatMap(Object.entries);
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9440` → after: `L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9440) · [Before (L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9440)

```diff
-     for (const yO of QO.c) {
+     for (const De of Qe.b) {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9442` → after: `L9442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9442) · [Before (L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9442)

```diff
-       if (!RO[OO]) throw new Error(`Missing "${OO}" item for vehicle type "${yO}"`)
+       if (!ze[ee]) throw new Error(`Missing "${ee}" item for vehicle type "${De}"`)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9455` → after: `L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9455) · [Before (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9455)

```diff
-   9731: (OO, DO, MO) => {
+   9896: (ee, Pe, Ne) => {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9459-L9460` → after: `L9458-L9459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9458-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9458-L9459) · [Before (L9459-L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9459-L9460)

```diff
-       g: () => uO,
-       k: () => LO,
+       f: () => ue,
+       i: () => te,
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9462-L9464` → after: `L9461-L9464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9461-L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9461-L9464) · [Before (L9462-L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9462-L9464)

```diff
-       n: () => kO,
-       r: () => XO,
-       s: () => EO
+       q: () => Re,
+       s: () => le,
+       u: () => He,
+       y: () => me
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9466-L9469` → after: `L9466-L9469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9466-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9466-L9469) · [Before (L9466-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9466-L9469)

```diff
-     var TO = MO(390),
-       SO = MO(672),
-       HO = MO(9601),
-       IO = MO(9734);
+     var Me = Ne(459),
+       qe = Ne(749),
+       ye = Ne(9764),
+       Ye = Ne(9899);
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9481` → after: `L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9481) · [Before (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9481)

```diff
-         [`${OO}|meta|charging2`]: {
+         [`${ee}|meta|charging2`]: {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9483` → after: `L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9483) · [Before (L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9483)

```diff
-           textureInfo: `${DO.textureName}_charging_2`
+           textureInfo: `${Pe.textureName}_charging_2`
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9485` → after: `L9485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9485) · [Before (L9485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9485)

```diff
-         [`${OO}|meta|charging3`]: {
+         [`${ee}|meta|charging3`]: {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9487` → after: `L9487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9487) · [Before (L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9487)

```diff
-           textureInfo: `${DO.textureName}_charging_3`
+           textureInfo: `${Pe.textureName}_charging_3`
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9489` → after: `L9489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9489) · [Before (L9489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9489)

```diff
-         [`${OO}|meta|charging4`]: {
+         [`${ee}|meta|charging4`]: {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9491` → after: `L9491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9491) · [Before (L9491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9491)

```diff
-           textureInfo: `${DO.textureName}_charging_4`
+           textureInfo: `${Pe.textureName}_charging_4`
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9507` → after: `L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9507) · [Before (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9507)

```diff
-         [`${OO}|meta|dir2`]: {
+         [`${ee}|meta|dir2`]: {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9510` → after: `L9510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9510) · [Before (L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9510)

```diff
-           textureInfo: `${DO.textureName}_dir_2`
+           textureInfo: `${Pe.textureName}_dir_2`
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9512` → after: `L9512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9512) · [Before (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9512)

```diff
-         [`${OO}|meta|dir3`]: {
+         [`${ee}|meta|dir3`]: {
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9515` → after: `L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9515) · [Before (L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9515)

```diff
-           textureInfo: `${DO.textureName}_dir_3`
+           textureInfo: `${Pe.textureName}_dir_3`
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9517` → after: `L9517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9517) · [Before (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9517)

```diff
-         [`${OO}|meta|dir4`]: {
+         [`${ee}|meta|dir4`]: {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9520` → after: `L9520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9520) · [Before (L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9520)

```diff
-           textureInfo: `${DO.textureName}_dir_4`
+           textureInfo: `${Pe.textureName}_dir_4`
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9522` → after: `L9522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9522) · [Before (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9522)

```diff
-         [`${OO}|meta|dir5`]: {
+         [`${ee}|meta|dir5`]: {
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9525` → after: `L9525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9525) · [Before (L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9525)

```diff
-           textureInfo: `${DO.textureName}_dir_5`
+           textureInfo: `${Pe.textureName}_dir_5`
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9527` → after: `L9527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9527) · [Before (L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9527)

```diff
-         [`${OO}|meta|dir6`]: {
+         [`${ee}|meta|dir6`]: {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9530` → after: `L9530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9530) · [Before (L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9530)

```diff
-           textureInfo: `${DO.textureName}_dir_6`
+           textureInfo: `${Pe.textureName}_dir_6`
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9532` → after: `L9532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9532) · [Before (L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9532)

```diff
-         [`${OO}|meta|dir7`]: {
+         [`${ee}|meta|dir7`]: {
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9535` → after: `L9535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9535) · [Before (L9535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9535)

```diff
-           textureInfo: `${DO.textureName}_dir_7`
+           textureInfo: `${Pe.textureName}_dir_7`
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9537` → after: `L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9537) · [Before (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9537)

```diff
-         [`${OO}|meta|dir8`]: {
+         [`${ee}|meta|dir8`]: {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9540` → after: `L9540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9540) · [Before (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9540)

```diff
-           textureInfo: `${DO.textureName}_dir_8`
+           textureInfo: `${Pe.textureName}_dir_8`
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9542` → after: `L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9542) · [Before (L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9542)

```diff
-         [`${OO}|meta|dir9`]: {
+         [`${ee}|meta|dir9`]: {
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9545` → after: `L9545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9545) · [Before (L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9545)

```diff
-           textureInfo: `${DO.textureName}_dir_9`
+           textureInfo: `${Pe.textureName}_dir_9`
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9547` → after: `L9547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9547) · [Before (L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9547)

```diff
-         [`${OO}|meta|dir10`]: {
+         [`${ee}|meta|dir10`]: {
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9550` → after: `L9550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9550) · [Before (L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9550)

```diff
-           textureInfo: `${DO.textureName}_dir_10`
+           textureInfo: `${Pe.textureName}_dir_10`
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9552` → after: `L9552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9552) · [Before (L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9552)

```diff
-         [`${OO}|meta|dir11`]: {
+         [`${ee}|meta|dir11`]: {
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9555` → after: `L9555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9555) · [Before (L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9555)

```diff
-           textureInfo: `${DO.textureName}_dir_11`
+           textureInfo: `${Pe.textureName}_dir_11`
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9557` → after: `L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9557) · [Before (L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9557)

```diff
-         [`${OO}|meta|dir12`]: {
+         [`${ee}|meta|dir12`]: {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9560` → after: `L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9560) · [Before (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9560)

```diff
-           textureInfo: `${DO.textureName}_dir_12`
+           textureInfo: `${Pe.textureName}_dir_12`
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9571-L9572` → after: `L9571-L9572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9571-L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9571-L9572) · [Before (L9571-L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9571-L9572)

```diff
-           heldItemGlb: `${DO}_${aO}`,
-           textureInfo: `${DO}_${aO}`
+           heldItemGlb: `${Pe}_${se}`,
+           textureInfo: `${Pe}_${se}`
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9575` → after: `L9575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9575) · [Before (L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9575)

```diff
-       for (const SO of QO) TO[`${OO}|meta|${SO}`] = {
+       for (const qe of Qe) Me[`${ee}|meta|${qe}`] = {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9577-L9578` → after: `L9577-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9577-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9577-L9578) · [Before (L9577-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9577-L9578)

```diff
-         heldItemGlb: `${DO}_${SO}`,
-         textureInfo: `${DO}_${SO}`
+         heldItemGlb: `${Pe}_${qe}`,
+         textureInfo: `${Pe}_${qe}`
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9585` → after: `L9585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9585) · [Before (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9585)

```diff
-         TO = (0, HO.D)(OO, DO);
+         Me = (0, ye.F)(ee, Pe);
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9596-L9598` → after: `L9596-L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9596-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9596-L9598) · [Before (L9596-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9596-L9598)

```diff
-       const SO = `Partially Full ${OO}`,
-         HO = `Half Full ${OO}`,
-         IO = `Nearly Full ${OO}`,
+       const qe = `Partially Full ${ee}`,
+         ye = `Half Full ${ee}`,
+         Ye = `Nearly Full ${ee}`,
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9605` → after: `L9605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9605) · [Before (L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9605)

```diff
-           rootMetaDesc: `${SO}|meta|charging1`
+           rootMetaDesc: `${qe}|meta|charging1`
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9611` → after: `L9611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9611) · [Before (L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9611)

```diff
-           rootMetaDesc: `${HO}|meta|charging1`
+           rootMetaDesc: `${ye}|meta|charging1`
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9617` → after: `L9617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9617) · [Before (L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9617)

```diff
-           rootMetaDesc: `${IO}|meta|charging1`
+           rootMetaDesc: `${Ye}|meta|charging1`
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9623` → after: `L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9623) · [Before (L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9623)

```diff
-           rootMetaDesc: `${uO}|meta|charging1`
+           rootMetaDesc: `${te}|meta|charging1`
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9629-L9632` → after: `L9629-L9632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9629-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9629-L9632) · [Before (L9629-L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9629-L9632)

```diff
-       return Object.fromEntries(SO.t.map((OO => {
-         const DO = (0, TO.Qd)(OO),
-           MO = (0, TO.Ud)(OO);
-         return [(0, TO.hc)(OO), {
+       return Object.fromEntries(qe.s.map((ee => {
+         const Pe = (0, Me.td)(ee),
+           Ne = (0, Me.xd)(ee);
+         return [(0, Me._b)(ee), {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9634` → after: `L9634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9634) · [Before (L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9634)

```diff
-             translationKey: `item:${DO}SpawnOrb`
+             translationKey: `item:${Pe}SpawnOrb`
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9637` → after: `L9637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9637) · [Before (L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9637)

```diff
-           textureInfo: `${MO}_spawn_orb`,
+           textureInfo: `${Ne}_spawn_orb`,
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9642` → after: `L9642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9642) · [Before (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9642)

```diff
-             translationKey: `item:${DO}SpawnOrbDescription`,
+             translationKey: `item:${Pe}SpawnOrbDescription`,
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9651` → after: `L9651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9651) · [Before (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9651)

```diff
-       Sheep: SO.r.Sheep,
+       Sheep: qe.q.Sheep,
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9659-L9661` → after: `L9659-L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9659-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9659-L9661) · [Before (L9659-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9659-L9661)

```diff
-       return Object.fromEntries(SO.n.flatMap((OO => {
-         const DO = (0, TO.Ud)(OO);
-         return SO.r[OO].map((MO => {
+       return Object.fromEntries(qe.p.flatMap((ee => {
+         const Pe = (0, Me.xd)(ee);
+         return qe.q[ee].map((Ne => {
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9665` → after: `L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9665) · [Before (L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9665)

```diff
-               heldItemGlb: (0, TO.Lb)(OO, "default")
+               heldItemGlb: (0, Me.Ab)(ee, "default")
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9667` → after: `L9667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9667) · [Before (L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9667)

```diff
-           return [(0, TO.Lb)(OO, MO), {
+           return [(0, Me.Ab)(ee, Ne), {
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9669` → after: `L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9669) · [Before (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9669)

```diff
-             textureInfo: `caught_${DO}_${HO?"default":MO}`,
+             textureInfo: `caught_${Pe}_${ye?"default":Ne}`,
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9688` → after: `L9688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9688) · [Before (L9688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9688)

```diff
-         ...IO.b[OO]
+         ...Ye.e[ee]
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9692` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9692) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9692)

```diff
-         [`${OO}|RequiresAmmo`]: {
+         [`${ee}|RequiresAmmo`]: {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/103.js` (Changed code · before: `L9695` → after: `L9695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78R9695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-ee2bf0c1b34acacbf7df0779ab119fdd501679fd2c6b8890d01cdb710b6f2e78) · [After (L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/103.js#L9695) · [Before (L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/103.js#L9695)

```diff
-           heldItemGlb: null !== (MO = TO.heldItemGlb) && void 0 !== MO ? MO : OO
+           heldItemGlb: null !== (Ne = Me.heldItemGlb) && void 0 !== Ne ? Ne : ee
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/104.js` (kq0h7.48001e13 → wnn0nb.b9159c50)

- **File**: `bundles/preprod.bloxd.io/chunks/js/104.js` (886 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864)

#### 1. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L4-L5)

```diff
-   9588: (OO, DO) => {
-     DO.c = function(OO) {
+   9743: (ee, Pe) => {
+     Pe.b = function(ee) {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L19)

```diff
-   9656: (OO, DO, MO) => {
+   9809: (ee, Pe, Ne) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L21)

```diff
-       A: () => zO,
+       B: () => he,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L23-L26` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L23-L26) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L23-L26)

```diff
-       H: () => EO,
-       K: () => aO,
-       L: () => gO,
-       b: () => TO,
+       E: () => se,
+       I: () => Re,
+       c: () => Me,
+       d: () => qe,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L30-L31` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L30) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L30-L31)

```diff
-       o: () => XO,
-       s: () => uO,
+       p: () => te,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L99)

```diff
-   9694: (OO, DO, MO) => {
+   9851: (ee, Pe, Ne) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L101-L106` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L101-L106) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L101-L106)

```diff
-       d: () => SO,
-       h: () => HO,
-       i: () => TO,
-       m: () => kO,
-       n: () => uO,
-       q: () => IO
+       b: () => qe,
+       c: () => ye,
+       e: () => Me,
+       g: () => le,
+       j: () => te,
+       n: () => Ye
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L117)

```diff
-       return `${HO.road} ${OO}`
+       return `${ye.road} ${ee}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L121)

```diff
-       return `${HO.line} ${OO}`
+       return `${ye.line} ${ee}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L125)

```diff
-       return `${HO.centre} ${OO}`
+       return `${ye.centre} ${ee}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L128)

```diff
-   9661: (OO, DO, MO) => {
+   9812: (ee, Pe, Ne) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L134-L135` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L132-L134) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L134-L135)

```diff
-       J: () => wO,
-       L: () => pO,
+       H: () => Ye,
+       K: () => Ve,
+       O: () => Se,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L139-L140` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L137-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L137-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L139-L140)

```diff
-       V: () => kO,
-       b: () => SO,
+       T: () => se,
+       X: () => ue,
+       Y: () => He,
+       ab: () => le,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L143)

```diff
-       h: () => ZO,
+       i: () => ye,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L147-L150` → after: `L146-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L146-L150) · [Before (L147-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L147-L150)

```diff
-       p: () => UO,
-       s: () => sO,
-       t: () => gO,
-       w: () => LO
+       o: () => Ke,
+       q: () => ze,
+       u: () => Ze,
+       y: () => je,
+       z: () => Re
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L152)

```diff
-     var TO = MO(675);
+     var Me = Ne(755);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L162)

```diff
-       return DO ? `${HO}|meta|rot${OO}${uO}` : 1 === OO ? HO : `${HO}|meta|rot${OO}`
+       return Pe ? `${ye}|meta|rot${ee}${te}` : 1 === ee ? ye : `${ye}|meta|rot${ee}`
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L166)

```diff
-       return OO.endsWith(uO) && OO.startsWith(`${HO}|`)
+       return ee.endsWith(te) && ee.startsWith(`${ye}|`)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L210)

```diff
-       return null !== MO ? `${OO}|meta|rot${DO}|${MO}` : 1 === DO ? OO : `${OO}|meta|rot${DO}`
+       return null !== Ne ? `${ee}|meta|rot${Pe}|${Ne}` : 1 === Pe ? ee : `${ee}|meta|rot${Pe}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L214-L215` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L214-L215) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L214-L215)

```diff
-       AO = 7 * TO.t,
-       RO = 4 * TO.t
+       Ke = 7 * Me.r,
+       ze = 4 * Me.r
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L217)

```diff
-   9617: (OO, DO, MO) => {
+   9778: (ee, Pe, Ne) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L219)

```diff
-       e: () => TO
+       d: () => Me
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L228)

```diff
-   9579: (OO, DO, MO) => {
+   9736: (ee, Pe, Ne) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L233-L234` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L235) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L233-L234)

```diff
-       k: () => GO,
-       m: () => VO,
+       n: () => eP,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L236-L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L237) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L236-L237)

```diff
-       s: () => vO,
-       u: () => oO
+       s: () => Ie
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L239-L262` → after: `L239-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L239-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L239-L262) · [Before (L239-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L239-L262)

```diff
-     var TO = MO(9588);
-     if (57 == MO.j) var SO = MO(115);
-     var HO = MO(9595),
-       IO = MO(9671),
-       uO = MO(9674),
-       kO = MO(9680),
-       aO = MO(9685),
-       QO = MO(9698),
-       LO = MO(9705),
-       gO = MO(9606),
-       zO = MO(6093),
-       EO = MO(9710),
-       PO = MO(390),
-       xO = MO(9668),
-       XO = MO(9620),
-       pO = MO(672),
- ... (8 more removed lines; see GitHub link above)
+     var Me = Ne(9743);
+     if (57 == Ne.j) var qe = Ne(141);
+     var ye = Ne(9749),
+       Ye = Ne(9827),
+       te = Ne(9833),
+       le = Ne(9840),
+       se = Ne(9847),
+       Qe = Ne(9855),
+       xe = Ne(9862),
+       Re = Ne(9769),
+       Le = Ne(6230),
+       me = Ne(9869),
+       he = Ne(459),
+       ue = Ne(9818),
+       He = Ne(9787),
+       Xe = Ne(749),
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/104.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-7817886898e798e27755d694ca4c316815ac3597c9606810abe2672c1adb1864) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/104.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/104.js#L282)

```diff
-       Ox: [14, 8, 11],
+       mu: [14, 8, 11],
```
