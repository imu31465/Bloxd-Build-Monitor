# Changed — Bundle Modifications Report (Part 002 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `2 / 83` (**349** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/151.css` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/151.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707)

#### 1. `bundles/preprod.bloxd.io/chunks/css/151.css` (Changed code · before: `L1-L107` → after: `L1-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707) · [After (L1-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/151.css#L1-L41) · [Before (L1-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/151.css#L1-L107)

```diff
- .BloxdForm .SectionTitle {
-   color: #d2d2d2;
-   font-size: 1rem;
-   padding-bottom: .5rem;
-   text-align: left
- }
- 
- .BloxdForm .SectionBody {
-   --boxEdgeColour: #2e3a66;
-   align-items: center;
-   border-width: 2px;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   padding: .5rem;
-   position: relative
- ... (91 more removed lines; see GitHub link above)
+ .LegacyLobbyLeaderboardContainer {
+   box-sizing: border-box;
+   flex: 1 0 1rem;
+   overflow: auto;
+   padding-top: 1.5rem;
+   width: 100%
+ }
+ 
+ .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard::-webkit-scrollbar,
+ .LegacyLobbyLeaderboardContainer::-webkit-scrollbar {
+   height: 1.5vmin;
+   max-height: 12px
+ }
+ 
+ .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard {
+   display: flex;
+ ... (25 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/151.css` (Changed code · before: `L112-L135` → after: `L46-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707) · [After (L46-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/151.css#L46-L76) · [Before (L112-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/151.css#L112-L135)

```diff
- @media(pointer:coarse) {
-   .LabeledInput .Label.ClickableLabel:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
- }
- 
- .LabeledInput .TextInput,
- .LabeledInput input[type=number] {
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   font-size: 1.2rem;
-   padding: .5rem;
- ... (8 more removed lines; see GitHub link above)
+ @media(hover:hover) {
+   .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr:hover {
+     background-color: #b3820e
+   }
+ }
+ 
+ .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr.pad-focused {
+   background-color: #b3820e
+ }
+ 
+ @media(hover:none) {
+   .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr:active {
+     background-color: #b3820e
+   }
+ }
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/151.css` (Changed code · before: `L137-L142` → after: `L78-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707) · [After (L78-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/151.css#L78-L100) · [Before (L137-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/151.css#L137-L142)

```diff
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   font-size: 1.2rem;
+   display: flex;
+   gap: .5em;
+   justify-content: center
+ }
+ 
+ .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr td:nth-of-type(2n) .LobbyLeaderboardValueBg {
+   background-color: rgba(57, 73, 128, .64)
+ }
+ 
+ .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr td.LobbyLeaderboardValueHighlighted .LobbyLeaderboardValueText {
+   color: #ffce5b
+ }
+ 
+ .LegacyLobbyLeaderboardContainer .LegacyLobbyLeaderboard table tbody tr td .LobbyLeaderboardValueText {
+   margin: 0 auto;
+   max-width: 24em;
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/151.css` (Changed code · before: `L224-L536` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/151.css#L106) · [Before (L224-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/151.css#L224-L536)

```diff
-   z-index: 10
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
-   align-items: center;
-   animation-delay: .2s;
-   background-color: rgba(179, 130, 14, .2);
-   color: #ffb914;
-   display: flex;
-   font-size: 12rem;
-   height: 14rem;
-   justify-content: center;
-   position: relative;
-   text-align: left;
-   width: 14rem
- }
- ... (297 more removed lines; see GitHub link above)
+   z-index: 1
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/151.css` (Changed code · before: `L638-L640` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/151.css#L208) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/151.css#L638-L640)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
+ .FloatingActions {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/151.css` (Changed code · before: `L642` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707) · [After (L210-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/151.css#L210-L221) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/151.css#L642)

```diff
-   display: grid;
+   display: flex;
+   flex-direction: column;
+   height: auto;
+   overflow: hidden;
+   position: fixed;
+   z-index: 3998
+ }
+ 
+ .FloatingActions .FloatingAction {
+   align-items: center;
+   color: #fff;
+   display: flex;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/151.css` (Changed code · before: `L644-L748` → after: `L223-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-aa5241e84383b327c1cc98355c09ca96a9862a45b4e88662e4d630751c4df707) · [After (L223-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/151.css#L223-L257) · [Before (L644-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/151.css#L644-L748)

```diff
-   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
- }
- 
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
- ... (89 more removed lines; see GitHub link above)
+   padding: .8rem;
+   transition: background-color .1s, color .1s;
+   width: auto
+ }
+ 
+ @media(hover:hover) {
+   .FloatingActions .FloatingAction:hover {
+     background-color: #3c4b68;
+     color: #ffb914;
+     cursor: pointer
+   }
+ }
+ 
+ .FloatingActions .FloatingAction.pad-focused {
+   background-color: #3c4b68;
+   color: #ffb914;
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/152.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/152.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd564fe212f2dc0e25bef4c3a37c63e723b84f39aa637fc7378e575685bf0755)

#### 1. `bundles/preprod.bloxd.io/chunks/css/152.css` (Changed code · before: `L726-L729` → after: `L1396-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd564fe212f2dc0e25bef4c3a37c63e723b84f39aa637fc7378e575685bf0755R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd564fe212f2dc0e25bef4c3a37c63e723b84f39aa637fc7378e575685bf0755) · [After (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/152.css#L1396-L1397) · [Before (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/152.css#L726-L729)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
-   align-items: stretch;
+ .SchematicPage .TexturePackSection .TexturePackList {
+   grid-gap: .6rem;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/152.css` (Changed code · before: `L731-L836` → after: `L1399-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd564fe212f2dc0e25bef4c3a37c63e723b84f39aa637fc7378e575685bf0755R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bd564fe212f2dc0e25bef4c3a37c63e723b84f39aa637fc7378e575685bf0755) · [After (L1399-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/152.css#L1399-L1429) · [Before (L731-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/152.css#L731-L836)

```diff
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
- }
- 
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
- ... (90 more removed lines; see GitHub link above)
+   gap: .6rem;
+   grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr))
+ }
+ 
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack {
+   height: auto;
+   width: auto
+ }
+ 
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackName {
+   font-size: .95rem
+ }
+ 
+ .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackAuthor {
+   display: none
+ }
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/155.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/155.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1)

#### 1. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L1` → after: `L1-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L1-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L1-L28) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L1)

```diff
- .ShaderPackPublishPage {
+ .BloxdForm .SectionTitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   padding-bottom: .5rem;
+   text-align: left
+ }
+ 
+ .BloxdForm .SectionBody {
+   --boxEdgeColour: #2e3a66;
+   align-items: center;
+   border-width: 2px;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   padding: .5rem;
+   position: relative
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L5-L19` → after: `L32-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L32-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L32-L108) · [Before (L5-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L5-L19)

```diff
-   margin: 0 auto;
-   max-width: 50rem;
-   padding-bottom: 1rem;
-   width: 100%
- }
- 
- .ShaderPackPublishPage .ShaderPackPublishBack {
-   align-items: center;
-   display: flex;
-   padding: .6rem .75rem
- }
- 
- .ShaderPackPublishPage .ShaderPackPublishBack .BackButton {
-   font-size: 1.5rem;
-   padding-left: .3rem;
+   justify-content: center;
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   right: 0;
+   top: 0;
+   transition: background-color .2s;
+   z-index: 2
+ }
+ 
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
+ .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
+   background-color: rgba(0, 0, 0, .75);
+   pointer-events: all
+ }
+ 
+ ... (61 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L24` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L113) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L24)

```diff
-   .ShaderPackPublishPage .ShaderPackPublishBack .BackButton:before {
+   .LabeledInput .Label.ClickableLabel:before {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L31-L40` → after: `L120-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L120-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L120-L174) · [Before (L31-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L31-L40)

```diff
- .ShaderPackPublishPage .ShaderPackPublishBack {
-   padding-left: 0
- }
- 
- .ShaderPackPublishPage .ShaderPackPublishTitle {
-   font-size: 1.8rem;
-   margin: 0
- }
- 
- .ShaderPackPublishForm {
+ .LabeledInput .TextInput,
+ .LabeledInput input[type=number] {
+   background-color: #2e3a66;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
+   box-shadow: none;
+   font-size: 1.2rem;
+   padding: .5rem;
+   text-align: left
+ }
+ 
+ .LabeledInput input[type=number] {
+   width: 7rem
+ }
+ 
+ .LabeledInput .BloxdDropdownControl {
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L43-L46` → after: `L177-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L177-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L177-L413) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L43-L46)

```diff
-   gap: .75rem
- }
- 
- .ShaderPackPublishForm .ShaderPackPublishIntro {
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
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
+   display: flex;
+ ... (221 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L48-L54` → after: `L415-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L415-L435) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L48-L54)

```diff
-   font-size: 1.1rem;
-   margin: 0
- }
- 
- .ShaderPackPublishForm .ShaderPackPublishSummary {
-   background-color: rgba(57, 73, 128, .4);
-   display: flex;
+   font-size: 1rem;
+   padding-top: .5rem;
+   text-align: left;
+   width: 100%
+ }
+ 
+ .SchematicListContainer {
+   background-color: #2e3a66;
+   padding: .5rem;
+   width: 100%
+ }
+ 
+ .SchematicListContainer.SchematicListContainerDisabled {
+   filter: brightness(.6);
+   pointer-events: none
+ }
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L57-L61` → after: `L525-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L525-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L525-L591) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L57-L61)

```diff
-   padding: .75rem
- }
- 
- .ShaderPackPublishForm .ShaderPackPublishSummary .ShaderPackPublishPackName {
-   font-size: 1.3rem;
+   grid-template-columns: repeat(2, 1fr)
+ }
+ 
+ .PluginCard {
+   --boxBackground: rgba(46, 58, 102, .5);
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .75rem;
+   min-width: 0;
+   padding: .6rem .75rem;
+   transition: scale .15s, background-color .15s, border-color .15s
+ }
+ 
+ @media(hover:hover) {
+   .PluginCard:hover {
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L63-L121` → after: `L593-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L593-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L593-L613) · [Before (L63-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L63-L121)

```diff
-   overflow-wrap: anywhere
- }
- 
- .ShaderPackPublishForm .ShaderPackPublishSummary .ShaderPackPublishPackSize {
-   color: #adadad;
-   font-size: 1rem
- }
- 
- .ShaderPackPublishForm .ShaderPackPublishNote {
-   align-items: center;
-   color: #82b3f5;
-   display: flex;
-   font-size: 1.05rem;
-   gap: .5rem;
-   overflow-wrap: anywhere
- }
- ... (43 more removed lines; see GitHub link above)
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
+ 
+ .PluginCard .PluginCardDescription {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   color: #d2d2d2;
+   display: -webkit-box;
+   font-size: .75rem;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L123-L138` → after: `L615-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L615-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L615-L624) · [Before (L123-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L123-L138)

```diff
-   gap: .4rem;
-   list-style: none;
-   margin: 0;
-   overflow-wrap: anywhere;
-   padding: 0
- }
- 
- .ShaderPackDiagnostics .ShaderPackDiagnosticLocation {
-   color: #ffb914;
-   font-family: monospace;
-   margin-right: .5rem
- }
- 
- .ShaderPackDiagnostics .ShaderPackDiagnosticVariants {
-   color: #adadad;
-   margin-left: .5rem
+   font-weight: 700
+ }
+ 
+ .PluginCard.PluginCardEnabled {
+   --boxBackground: rgba(255, 185, 20, .2);
+   --boxEdgeColour: #ffb914
+ }
+ 
+ .PluginCard.PluginCardEnabled .PluginCardToggleLabel {
+   color: #ffb914
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L240-L242` → after: `L726-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L726-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L726-L777) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L240-L242)

```diff
- .ShaderPackDropZone {
-   border: 1px solid #ffb914;
-   box-sizing: border-box;
+ .BloxdForm.GamemodeForm .SectionBody,
+ .BloxdForm.MapTypeForm .SectionBody {
+   grid-gap: .5rem;
+   align-items: stretch;
+   display: grid;
+   gap: .5rem;
+   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
+ }
+ 
+ .BloxdForm.GamemodeForm .SectionBody .MapType,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+ .BloxdForm.MapTypeForm .SectionBody .MapType,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+   background: none;
+   border: none;
+   box-sizing: content-box;
+ ... (36 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/155.css` (Changed code · before: `L244-L302` → after: `L779-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-f2b283cb7747725b15d28fc66cc9c2b5d43a1917738faf73f1d6554b94baaba1) · [After (L779-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/155.css#L779-L836) · [Before (L244-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/155.css#L244-L302)

```diff
-   min-height: 12rem;
-   padding: 2rem 1rem
- }
- 
- .ShaderPackDropZone,
- .ShaderPackDropZone .ShaderPackDropZoneBody {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem
- }
- 
- .ShaderPackDropZone .ShaderPackDropZoneIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
- ... (43 more removed lines; see GitHub link above)
+   padding: 1rem;
+   position: relative;
+   transition: border-color .2s
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+ 
+   .BloxdForm.GamemodeForm .SectionBody .MapType,
+   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+   .BloxdForm.MapTypeForm .SectionBody .MapType,
+   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+     font-size: 1.25rem;
+     padding: .5rem
+   }
+ }
+ 
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/172.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/172.css` (264 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df)

#### 1. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1` → after: `L1-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1-L9) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1)

```diff
- .PlayerProfile {
+ .GameInformation {
+   display: flex;
+   flex-direction: column;
+   flex-grow: 1;
+   isolation: isolate;
+   z-index: 1
+ }
+ 
+ .GameInformation.GameInformationFadeIn {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L13-L36` → after: `L18-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L18-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L18-L23) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L13-L36)

```diff
- .PlayerProfile .PlayerProfileBackgroundContainer {
-   background-color: #1d2540;
-   inset: 0;
-   overflow: hidden;
-   pointer-events: none;
-   position: absolute;
-   z-index: -1
- }
- 
- .PlayerProfile .PlayerProfileBackgroundContainer .PlayerProfileBackground {
-   -ms-interpolation-mode: nearest-neighbor;
-   background-position: 50%;
-   background-size: 8rem;
-   filter: brightness(.6);
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
- ... (8 more removed lines; see GitHub link above)
+ .GameInformation.GameInformationReleaseCountdown .CustomLobbyListInner,
+ .GameInformation.GameInformationReleaseCountdown .GameInformationBottom .LobbyCollectionHeader,
+ .GameInformation.GameInformationReleaseCountdown .GameInformationTopBackgroundImage,
+ .GameInformation.GameInformationReleaseCountdown .GameInformationTopLeftBody {
+   filter: grayscale(100%) brightness(80%) !important;
+   pointer-events: none
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L39-L42` → after: `L26-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L26-L32) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L39-L42)

```diff
- .PlayerProfile .PlayerProfileHeader {
-   align-items: center;
-   display: flex;
-   padding: .6rem .75rem
+ .GameInformation .GameInformationDescription {
+   color: #d2d2d2;
+   font-size: 1.5rem;
+   font-weight: 600;
+   margin: 0;
+   max-width: 50rem;
+   text-align: center
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L45-L48` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L35-L36) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L45-L48)

```diff
- .PlayerProfile .PlayerProfileHeader .BackButton {
-   font-size: 1.5rem;
-   padding-left: .3rem;
-   position: relative
+ .GameInformation .GameInformationDescriptionBelow {
+   display: none
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L51-L55` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L39-L41) · [Before (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L51-L55)

```diff
- @media(pointer:coarse) {
-   .PlayerProfile .PlayerProfileHeader .BackButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
+ @media(orientation:portrait)and (max-width:600px) {
+   .GameInformation .GameInformationTop:has(.GameEventPanel) .GameInformationTopLeft .GameInformationDescription {
+     display: none
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L59-L65` → after: `L44-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L44-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L44-L52) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L59-L65)

```diff
- .PlayerProfile .PlayerProfileHeader .PlayerProfileExclusionActions {
-   color: #adadad;
-   display: flex;
-   font-size: .9rem;
-   gap: 1.2rem;
-   margin-left: auto;
-   padding-right: .5rem
+   .GameInformation .GameInformationTop:has(.GameEventPanel) .GameInformationDescriptionBelow {
+     box-sizing: border-box;
+     display: block;
+     flex-basis: 100%;
+     max-width: none;
+     padding: 0 1rem 1.5rem;
+     position: relative;
+     z-index: 3
+   }
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L68-L69` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L55-L57) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L68-L69)

```diff
- .PlayerProfile .PlayerProfileCentredMessage {
-   align-items: center;
+ .GameInformation .GameInformationInner {
+   align-items: flex-start;
+   box-sizing: border-box;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L72-L80` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L60-L63) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L72-L80)

```diff
-   font-size: 2rem;
-   gap: .75rem;
-   justify-content: center;
-   min-height: 50vh
- }
- 
- .PlayerProfile .PlayerProfileCentredMessage.PlayerProfileError .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
+   flex-grow: 1;
+   left: 0;
+   top: 0;
+   width: 100%
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L83-L84` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L66-L67) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L83-L84)

```diff
- .PlayerProfile .PlayerProfileCentredMessage.PlayerProfileError .PlayerProfileErrorText {
-   font-size: 1.25rem
+ .GameInformation .GameInformationInner:has(>.GameInformationBottom) .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody:after {
+   min-height: 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L87-L88` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L70-L71) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L87-L88)

```diff
- .PlayerProfile .PlayerProfileContent {
-   align-items: center;
+ .GameInformation .GameInformationInner .LobbyCollection {
+   box-sizing: border-box;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L90-L91` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L73-L78) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L90-L91)

```diff
-   gap: 2rem;
-   justify-content: center
+   flex-direction: column;
+   font-size: 1.2rem;
+   gap: .5rem;
+   opacity: 1;
+   transition: opacity .1s;
+   width: 100%
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L94-L97` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L81-L82) · [Before (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L94-L97)

```diff
- .PlayerProfile .PlayerProfileLeft {
-   align-items: center;
-   display: flex;
-   flex-direction: column
+ .GameInformation .GameInformationInner .LobbyCollection.LobbyCollectionHidden {
+   opacity: 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L100-L103` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L85-L87) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L100-L103)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileName {
-   font-size: 2rem;
-   text-align: center;
-   word-break: break-word
+ .GameInformation .GameInformationInner .LobbyCollection.RecentLobbyCollection {
+   align-items: center;
+   flex-direction: row
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L106` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L90) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L106)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName {
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader {
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L108-L119` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L92-L94) · [Before (L108-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L108-L119)

```diff
-   background: none;
-   border: none;
-   color: inherit;
-   cursor: pointer;
-   display: inline-flex;
-   font: inherit;
-   font-size: 2rem;
-   gap: .4em;
-   justify-content: center;
-   max-width: 100%;
-   padding: .1em .3em;
-   position: relative
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L123` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L98) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L123)

```diff
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName {
+   .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader .SecondaryButton {
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L130` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L105-L106) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L130)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName .PlayerProfileOwnNamePen {
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader .LobbyCollectionTitle {
+   align-items: center;
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L132-L133` → after: `L108-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L108-L114) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L132-L133)

```diff
-   flex-shrink: 0;
-   font-size: .55em
+   display: flex;
+   font-size: 1.5rem;
+   gap: .5rem;
+   line-height: 1em;
+   margin: 0;
+   padding-right: .5rem;
+   text-align: left
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L136-L143` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L117-L119) · [Before (L136-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L136-L143)

```diff
- @media(hover:hover) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:hover {
-     background-color: rgba(57, 73, 128, .4)
-   }
- 
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:hover .PlayerProfileOwnNamePen {
-     color: #ffb914
-   }
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader .LobbyCollectionTitle .LobbyCollectionTitleText {
+   padding: .2rem .4rem;
+   position: relative
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L146-L147` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L122-L128) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L146-L147)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName.pad-focused {
-   background-color: rgba(57, 73, 128, .4)
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader .LobbyCollectionTitle .LobbyCollectionTitleText .LobbyCollectionTitleTextBackground {
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: -1
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L150-L151` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L131-L133) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L150-L151)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName.pad-focused .PlayerProfileOwnNamePen {
-   color: #ffb914
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader.SandboxWorldsLobbyCollectionHeader {
+   --fa-primary-color: #463bd9;
+   --fa-secondary-color: #ffb914
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L154-L161` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L136-L138) · [Before (L154-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L154-L161)

```diff
- @media(hover:none) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:active {
-     background-color: rgba(57, 73, 128, .4)
-   }
- 
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:active .PlayerProfileOwnNamePen {
-     color: #ffb914
-   }
+ .GameInformation .GameInformationInner .LobbyCollection .LobbyCollectionHeader.SandboxWorldsLobbyCollectionHeader .LobbyCollectionTitleText .LobbyCollectionTitleTextBackground {
+   background-image: linear-gradient(20deg, #463bd9 20%, #ffb914);
+   opacity: .8
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L164-L166` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L141-L143) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L164-L166)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList {
+   height: 12rem;
+   width: 100%
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L169-L171` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L146-L147) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L169-L171)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor {
-   align-items: stretch;
-   box-sizing: border-box;
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList .CustomLobbyListInner {
+   align-items: center;
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L173-L176` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L149-L153) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L173-L176)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   max-width: 44rem;
-   min-width: min(100%, 20rem);
+   flex-wrap: wrap;
+   gap: 1rem;
+   justify-content: flex-start;
+   min-width: 0;
+   padding-bottom: calc(250px + 2rem);
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L180-L183` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L157-L161) · [Before (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L180-L183)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem 1rem
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList .CustomLobbyListInner:has(+.GameInformationPageContentAnchor .GamePageContent) {
+   align-content: flex-start;
+   box-sizing: border-box;
+   min-height: 100%;
+   padding-bottom: 1rem
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L186` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L164-L166) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L186)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterAccNameInputRow {
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList .CustomLobbyListInner .CustomLobbyLoader {
+   align-items: flex-start;
+   align-self: stretch;
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L188-L189` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L168-L170) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L188-L189)

```diff
-   flex: 1000 1 18rem;
-   min-width: 0
+   font-size: 2.5rem;
+   justify-content: flex-start;
+   padding: 0 1rem
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L192-L194` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L173-L175) · [Before (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L192-L194)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper input {
-   border-bottom-right-radius: 0;
-   border-top-right-radius: 0
+ .GameInformation .GameInformationInner .LobbyCollection .CustomLobbyList .CustomLobbyListInner .CreateCustomLobby .svg-inline--fa {
+   color: #ffb914;
+   font-size: 2.2rem
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L197-L200` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L178-L179) · [Before (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L197-L200)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseRandomNameButton {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
+ .GameInformation .GameInformationInner .GameInformationTop {
+   align-items: stretch;
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L211-L213` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L182-L183) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L211-L213)

```diff
-   font-size: 2rem;
-   min-width: 0;
-   padding: .5rem
+   justify-content: flex-start;
+   width: 100%
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L216-L218` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L186-L188) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L216-L218)

```diff
- @media(orientation:portrait)and (max-width:450px) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName {
-     font-size: 1.5rem
+ @media(orientation:portrait) {
+   .GameInformation .GameInformationInner .GameInformationTop {
+     flex-wrap: wrap
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L222-L231` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L192-L194) · [Before (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L222-L231)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName.NoInput {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .15);
-   display: flex;
-   justify-content: center
- }
- 
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName::placeholder {
-   color: #d2d2d2;
-   opacity: 1
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundColor,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundImage {
+   pointer-events: none
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L234-L239` → after: `L197-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L197-L204) · [Before (L234-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L234-L239)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton {
-   align-items: center;
-   display: flex;
-   flex: 1 0 10rem;
-   font-size: 1.5rem;
-   justify-content: center
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundColor {
+   background-color: #1d2540;
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: 1
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L242-L246` → after: `L207-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L207-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L207-L220) · [Before (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L242-L246)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .ChooseAccNameError {
-   color: #f39898;
-   font-size: 1rem;
-   padding: .5rem;
-   text-shadow: 1px 1px 3px #000
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundImage {
+   --progressiveImagePosition: 50% 30%;
+   background-position: var(--progressiveImagePosition);
+   background-size: cover;
+   filter: brightness(.4) blur(.25em);
+   height: 95vh;
+   left: -5%;
+   -webkit-mask-image: linear-gradient(180deg, #000, transparent);
+   mask-image: linear-gradient(180deg, #000, transparent);
+   position: absolute;
+   top: -5%;
+   transition: background-image .2s;
+   width: 110%;
+   z-index: 2
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L249-L250` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L223-L226) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L249-L250)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper {
-   gap: .5rem
+ @media(prefers-reduced-motion:reduce) {
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundImage {
+     transition: none
+   }
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L253-L254` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L229-L230) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L253-L254)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterAccNameInputRow {
-   flex-basis: auto
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopBackgroundContainer .GameInformationTopBackgroundImage .ProgressiveImagePlaceholder {
+   background-color: #1d2540
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L257-L259` → after: `L233-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L233-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L233-L245) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L257-L259)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .EnterName {
-   font-size: 1.5rem;
-   width: calc(14.5em + 1.4rem)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft {
+   align-items: flex-start;
+   box-sizing: border-box;
+   display: flex;
+   flex: fit-content 1;
+   flex-direction: column;
+   gap: 1rem;
+   height: 100%;
+   justify-content: flex-start;
+   min-width: 0;
+   padding-bottom: 3rem;
+   position: relative;
+   z-index: 3
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L262` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L248-L251) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L262)

```diff
- @media(pointer:coarse) {
+ @media(orientation:portrait) {
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft {
+     height: auto
+   }
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L264-L268` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L253-L254) · [Before (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L264-L268)

```diff
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton,
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseRandomNameButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft:has(~.GameEventPanel) .GameInformationTopLeftBody:after {
+     min-height: 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L272-L273` → after: `L258-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L258-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L258-L265) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L272-L273)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .EnterAccNameDivWrapper .ChooseNameButton {
-   flex-basis: auto
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   flex-grow: 1;
+   gap: 2rem;
+   justify-content: flex-start;
+   width: 100%
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L276-L278` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L268-L271) · [Before (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L276-L278)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .ChooseAccNameError {
-   contain: inline-size;
-   text-align: center
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody:after,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody:before {
+   content: "";
+   flex: 1 0
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L281-L282` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L274-L275) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L281-L282)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .PlayerProfileNameEditorCancel {
-   align-self: center
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody:after {
+   min-height: max(0px, var(--home-page-ad-clearance, 0px) - 3rem)
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L285-L290` → after: `L278-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L278-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L278-L283) · [Before (L285-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L285-L290)

```diff
- @media(pointer:coarse) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileNameEditor .PlayerProfileNameEditorCancel {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   position: relative
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L293-L299` → after: `L286-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L286-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L286-L292) · [Before (L293-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L293-L299)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileModel {
-   aspect-ratio: 2/3;
-   flex-grow: 1;
-   font-size: 3rem;
-   height: 35rem;
-   overflow: hidden;
-   position: relative
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList {
+   align-items: stretch;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .9rem;
+   gap: .5rem;
+   justify-content: center
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L302-L303` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L295-L296) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L302-L303)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileModel:empty {
-   display: none
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList.GameInformationHeaderTagListPending {
+   visibility: hidden
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L306` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L299) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L306)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileModel .PlayerProfileModelLoading {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag {
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L309` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L303-L304) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L309)

```diff
-   inset: 0;
+   font-weight: 800;
+   height: 2.2rem;
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L311` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L306) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L311)

```diff
-   position: absolute
+   padding: 0 .5rem
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L314-L319` → after: `L309-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L309-L312) · [Before (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L314-L319)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileModel .CharCustomisationPreview {
-   align-items: center;
-   display: flex;
-   height: 100%;
-   justify-content: center;
-   width: 100%
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.newMap,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.newMaps,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.updated {
+   --boxArt: linear-gradient(125deg, #14924c, #1dd06d)
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L322-L325` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L315-L317) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L322-L325)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileModel .CharCustomisationPreview .CharCustomisationPreviewCanvas {
-   height: 100%;
-   outline: none;
-   width: 100%
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.limitedTimeGame,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.new {
+   --boxArt: linear-gradient(125deg, #d02c2c, #e94646)
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L328-L334` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L320-L321) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L328-L334)

```diff
- .PlayerProfile .PlayerProfileLeft .PlayerProfileCustomise {
-   align-items: center;
-   display: flex;
-   font-size: 1.25rem;
-   gap: .5rem;
-   justify-content: center;
-   margin-top: .75rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.ranked {
+   --boxArt: linear-gradient(125deg, #9b39d5, #a54dd9)
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L337-L342` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L324-L326) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L337-L342)

```diff
- @media(pointer:coarse) {
-   .PlayerProfile .PlayerProfileLeft .PlayerProfileCustomise {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.popular {
+   --boxArt: linear-gradient(125deg, #ffb914, #ffce5b);
+   color: #000
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L345-L349` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L329-L330) · [Before (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L345-L349)

```diff
- .PlayerProfile .PlayerProfileRight {
-   display: flex;
-   flex-direction: column;
-   gap: 2rem;
-   min-width: 0
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.playerCrafted {
+   --boxArt: linear-gradient(125deg, #463bd9, #6b62e1)
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L352-L355` → after: `L333-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L333-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L333-L338) · [Before (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L352-L355)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats {
-   display: flex;
-   flex-wrap: wrap;
-   gap: 1rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.event {
+   --boxArt: linear-gradient(125deg, #cc7522, #ff922b)
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .GameInformationHeaderTag.CustomGameCategory {
+   --boxArt: linear-gradient(125deg, #c26e92, #f38ab6)
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L358` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L341) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L358)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip {
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L361-L364` → after: `L345-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L345-L350) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L361-L364)

```diff
-   gap: .75rem;
-   padding: .75rem 1rem;
-   width: -moz-fit-content;
-   width: fit-content
+   font-weight: 800;
+   gap: .5rem;
+   height: 2.2rem;
+   justify-content: center;
+   padding: 0 .5rem;
+   position: relative
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L367-L368` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L353-L354) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L367-L368)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--indigo {
-   --boxBackground: #463bd9
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.CustomGameChipOwner {
+   padding-right: 0
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L371-L372` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L357-L358) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L371-L372)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--teal {
-   --boxBackground: #0ec28c
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.CustomGameChipOwner .ProfilePreview {
+   font-size: .75rem
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L375-L376` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L361-L362) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L375-L376)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--pink {
-   --boxBackground: #c26e92
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.CustomGameChipOwner .CustomGameChipOwnerPlaceholder {
+   width: 7rem
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L379-L380` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L365-L366) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L379-L380)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat.PlayerProfileStat--orange {
-   --boxBackground: #cc7522
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.CustomGameChipPending {
+   visibility: hidden
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L383-L386` → after: `L369-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L369-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L369-L374) · [Before (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L383-L386)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatIcon {
-   color: #ffb914;
-   flex-shrink: 0;
-   font-size: 1.25rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip .CustomGameChipLabel {
+   color: #d2d2d2;
+   font-weight: 600;
+   left: 0;
+   position: absolute;
+   transform: translateY(-100%)
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L389-L390` → after: `L377-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L377-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L377-L387) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L389-L390)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText {
-   display: flex;
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip .ButtonBody {
+   padding: 0 .1rem
+ }
+ 
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.GameChipUpdateCountdown {
+   --boxEdgeWidth: 2px;
+   align-items: stretch;
+   border-image: linear-gradient(125deg, #14924c, #1dd06d) 1;
+   border-image-width: 0 var(--boxEdgeWidth) var(--boxEdgeWidth);
+   border-top-width: 0;
+   box-sizing: border-box;
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L392` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L389-L390) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L392)

```diff
-   min-width: 0
+   gap: 0;
+   padding: 0
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L395-L397` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L393-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L393-L397) · [Before (L395-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L395-L397)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText .PlayerProfileStatLabel {
-   font-size: .8rem;
-   opacity: .8
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.GameChipUpdateCountdown .GameChipUpdateCountdownTop {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   font-size: 1rem;
+   padding: 0 .5rem;
+   text-align: center
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L400-L401` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L400-L405) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L400-L401)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileStats .PlayerProfileStat .PlayerProfileStatText .PlayerProfileStatValue {
-   font-size: 1.1rem;
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationHeaderTagList .CustomGameChip.GameChipUpdateCountdown .GameChipUpdateCountdownBottom {
+   align-items: center;
+   background-color: rgba(29, 37, 64, .5);
+   display: flex;
+   flex-grow: 1;
+   font-size: 1.2rem;
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L403` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L407-L408) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L403)

```diff
-   word-break: break-word
+   justify-content: center;
+   padding: 0 1rem
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L406` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L411-L413) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L406)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileGames {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle {
+   align-items: center;
+   column-gap: 2rem;
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L409` → after: `L416-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L416-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L416-L419) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L409)

```diff
-   gap: 1rem
+   flex-wrap: wrap;
+   justify-content: center;
+   min-height: 5rem;
+   row-gap: 1.5rem
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L412-L413` → after: `L422-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L422-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L422-L426) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L412-L413)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileGames .PlayerProfileGamesTitle {
-   font-size: 1.25rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationTitleAndChips {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: 1.5rem
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L416-L417` → after: `L429-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L429-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L429-L433) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L416-L417)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileGames .PlayerProfileNoGames {
-   opacity: .7
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationTitleAndChips .GameInformationTitleText {
+   font-size: 4rem;
+   line-height: 4rem;
+   margin: 0;
+   text-align: center
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L420-L424` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L436-L437) · [Before (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L420-L424)

```diff
- .PlayerProfile .PlayerProfileRight .PlayerProfileGames .PlayerProfileGamesGrid {
-   display: grid;
-   grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
-   max-height: 20rem;
-   overflow-y: auto
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationTitleAndChips .GameInformationTitleText .GameInformationTitleVariation {
+   color: #ffce5b
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L427-L449` → after: `L440-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L440-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L440-L445) · [Before (L427-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L427-L449)

```diff
- .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileContentTopAligned {
-   align-items: flex-start
- }
- 
- .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft:has(.PlayerProfileNameEditor) {
-   flex-shrink: 0;
-   max-width: max(60%, 23.5rem)
- }
- 
- .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide {
-   overflow: visible
- }
- 
- .PlayerProfile:not(.PlayerProfilePortrait) .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide .CharCustomisationPreview {
-   clip-path: inset(0 0 0 2rem);
-   height: auto;
- ... (7 more removed lines; see GitHub link above)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem;
+   justify-content: center
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L452-L453` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L448-L449) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L452-L453)

```diff
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileLeft {
-   max-width: 100%
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList.GameInformationVariationListBig .GameInformationVariation {
+   height: 6rem
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L456-L458` → after: `L452-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L452-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L452-L462) · [Before (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L456-L458)

```diff
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide {
-   aspect-ratio: 1.2;
-   max-width: 100%
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation {
+   align-items: center;
+   box-sizing: border-box;
+   cursor: pointer;
+   display: flex;
+   font-weight: 700;
+   height: 4rem;
+   justify-content: center;
+   min-width: 10rem;
+   position: relative;
+   transition: color .1s
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L461-L463` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L465-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L465-L467) · [Before (L461-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L461-L463)

```diff
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileRight {
-   align-self: stretch;
-   max-width: 100%
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation .ProgressiveImagePlaceholder {
+   background-position: 50% 40%;
+   background-size: 150%
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L466-L469` → after: `L470-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L470-L473) · [Before (L466-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L466-L469)

```diff
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileRight .PlayerProfileGames .PlayerProfileGamesGrid {
-   max-height: -moz-fit-content;
-   max-height: fit-content
- }
+ @keyframes loadingShimmer150 {
+   0% {
+     transform: translateX(-33.3333333333%)
+   }
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L471-L472` → after: `L475-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L475-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L475-L477) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L471-L472)

```diff
- .PlayerProfile.PlayerProfilePortrait .PlayerProfileSocialLinksList {
-   grid-template-columns: 1fr
+   to {
+     transform: none
+   }
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L475-L478` → after: `L480-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L480-L482) · [Before (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L475-L478)

```diff
- .PlayerProfileSocialLinks {
-   display: flex;
-   flex-direction: column;
-   gap: .75rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation .ProgressiveImagePlaceholder:after {
+   animation-name: loadingShimmer150;
+   width: 150%
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L481-L486` → after: `L485-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L485-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L485-L491) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L481-L486)

```diff
- .PlayerProfileSocialLinks .PlayerProfileSocialLinksList {
-   grid-gap: .6rem;
-   display: grid;
-   gap: .6rem;
-   grid-template-columns: repeat(auto-fill, minmax(max(min(100%, 18rem), (100% - .6rem)/2), 1fr));
-   max-width: 50rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation {
+   --boxArt: var(--variation-art, none);
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 50% 40%;
+   --boxArtSize: 150%;
+   --boxArtRepeat: repeat;
+   --boxEdgeWidth: 2px
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L489` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L494) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L489)

```diff
- .PlayerProfileSocialLinks .PlayerProfileSocialLink {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation .GameInformationVariationCCU {
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L491` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L496-L497) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L491)

```diff
-   color: #fff;
+   background-color: rgba(29, 37, 64, .5);
+   color: #d2d2d2;
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L493-L498` → after: `L499-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L499-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L499-L507) · [Before (L493-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L493-L498)

```diff
-   gap: .85rem;
-   min-height: 3.9rem;
-   padding: 0 .85rem;
-   position: relative;
-   text-align: left;
-   transition: --boxOffset .1s, background-color .2s
+   font-size: 1rem;
+   font-weight: 800;
+   height: 1.45rem;
+   justify-content: center;
+   min-width: 2rem;
+   padding: 0 .25rem;
+   position: absolute;
+   right: 0;
+   top: 0
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L501` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L510) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L501)

```diff
- .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkMain {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation .GameInformationVariationCCU .GameInformationVariationCCUInner {
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L505-L509` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L513-L514) · [Before (L505-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L505-L509)

```diff
-   flex: 1 1;
-   gap: .85rem;
-   min-width: 0;
-   padding: .7rem 0;
-   text-decoration: none
+   gap: .3rem;
+   justify-content: center
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L512` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L517) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L512)

```diff
- .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation .GameInformationVariationTitle {
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L514` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L519) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L514)

```diff
-   color: #fff;
+   background-color: rgba(0, 0, 0, .5);
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L516-L524` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L521) · [Before (L516-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L516-L524)

```diff
-   flex-shrink: 0;
-   font-size: 1.2rem;
-   height: 2.5rem;
-   justify-content: center;
-   overflow: hidden;
-   width: 2.5rem
- }
- 
- .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon svg:not(.YoutubeIcon) {
+   font-size: 1.5rem;
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L529-L570` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L528-L530) · [Before (L529-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L529-L570)

```diff
- .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon.PlayerProfileSocialLinkIconYoutube {
-   min-width: 2.5rem;
-   overflow: visible;
-   width: auto
- }
- 
- .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkText {
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-width: 0
- }
- 
- .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkText .PlayerProfileSocialLinkName {
-   font-weight: 800;
-   word-break: break-word
- ... (26 more removed lines; see GitHub link above)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation:not(.SelectedGameInformationVariation) {
+   --boxEdgeColour: #a4a4a4;
+   color: #f6f6f6
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L574-L575` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L534-L535) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L574-L575)

```diff
-   .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton:hover {
-     --boxBackground: rgba(57, 73, 128, .6)
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation:not(.SelectedGameInformationVariation):hover {
+     --boxEdgeColour: #b3820e
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L579-L580` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L539-L540) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L579-L580)

```diff
- .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton.pad-focused {
-   --boxBackground: rgba(57, 73, 128, .6)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation:not(.SelectedGameInformationVariation).pad-focused {
+   --boxEdgeColour: #b3820e
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L584-L596` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L544-L545) · [Before (L584-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L584-L596)

```diff
-   .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton:active {
-     --boxBackground: rgba(57, 73, 128, .6)
-   }
- }
- 
- .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked {
-   cursor: pointer;
-   opacity: .85
- }
- 
- @media(hover:hover) {
-   .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked:hover {
-     opacity: 1
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation:not(.SelectedGameInformationVariation):active {
+     --boxEdgeColour: #b3820e
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L600-L601` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L549-L551) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L600-L601)

```diff
- .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked.pad-focused {
-   opacity: 1
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationTitle .GameInformationVariationList .GameInformationVariation.SelectedGameInformationVariation {
+   --boxEdgeColour: #ffb914;
+   color: #fff
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L604-L607` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L554-L555) · [Before (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L604-L607)

```diff
- @media(hover:none) {
-   .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked:active {
-     opacity: 1
-   }
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationHeader .GameInformationDescription {
+   min-height: 2rem
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L610-L611` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L558-L559) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L610-L611)

```diff
- .PlayerProfilePlayGraph {
-   --boxBackground: rgba(23, 29, 51, .92);
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows {
+   align-items: center;
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L615-L616` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L563) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L615-L616)

```diff
-   min-width: 0;
-   padding: .75rem 1rem
+   min-width: min(32rem, 100%)
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L619-L635` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L566) · [Before (L619-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L619-L635)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphHeader {
-   align-items: baseline;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem 1rem
- }
- 
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphTitle {
-   font-size: 1.25rem
- }
- 
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphStreak {
-   font-size: 1rem;
-   white-space: nowrap
- }
- 
- ... (1 more removed lines; see GitHub link above)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow {
```

#### 98. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L638` → after: `L569-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L569-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L569-L573) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L638)

```diff
-   gap: .5rem
+   flex-wrap: wrap;
+   gap: 1rem;
+   justify-content: center;
+   min-width: 0;
+   width: 100%
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L641` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L576) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L641)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphControls {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .GameInformationButton {
```

#### 100. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L644-L645` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L580-L581) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L644-L645)

```diff
-   gap: .5rem;
-   margin-left: auto
+   font-size: 2.5rem;
+   justify-content: center
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L648-L650` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L584-L585) · [Before (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L648-L650)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphHidden {
-   color: #adadad;
-   font-size: .8rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .GameInformationButton .ButtonBody {
+   padding: .5rem 1rem
```

#### 102. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L653-L660` → after: `L588-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L588-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L588-L591) · [Before (L653-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L653-L660)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphWeeks {
-   display: flex;
-   flex-direction: row-reverse;
-   flex-wrap: wrap;
-   gap: 0 3px;
-   height: calc(5.9rem + 21px);
-   justify-content: flex-end;
-   overflow: hidden
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .GameInformationButton .ButtonBody .GameInformationButtonInner {
+   min-width: 0;
+   padding: .5rem .1rem;
+   white-space: normal
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L663-L666` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L594-L598) · [Before (L663-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L663-L666)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphWeek {
-   display: flex;
-   flex-direction: column;
-   gap: 3px
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow.GameInformationButtonRowPrimary .GameInformationButton:first-of-type {
+   font-size: 2.5rem;
+   font-weight: 700;
+   max-width: 100%;
+   min-width: min(32rem, 100%)
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L669-L675` → after: `L601-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L601-L603) · [Before (L669-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L669-L675)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphMonth {
-   color: #adadad;
-   font-size: .7rem;
-   height: 1rem;
-   line-height: 1rem;
-   white-space: nowrap;
-   width: .7rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow.GameInformationButtonRowSecondary .GameInformationButton {
+   font-size: 1.5rem;
+   height: 3.2rem
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L678-L680` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L606-L608) · [Before (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L678-L680)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphWeek:nth-child(-n+2) .PlayerProfilePlayGraphMonth {
-   display: flex;
-   justify-content: flex-end
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow.GameInformationButtonRowSecondary .GameInformationButton .ButtonBody,
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow.GameInformationButtonRowSecondary .GameInformationButton .ButtonBody .GameInformationButtonInner {
+   padding-block: 0
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L683-L686` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L611-L613) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L683-L686)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphDay {
-   background-color: #3c4b68;
-   height: .7rem;
-   width: .7rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow.GameInformationButtonRowSecondary .JoinLobbyContainer {
+   --joinLobbyFontSize: 1.5rem;
+   height: 3.2rem
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L689-L690` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L616-L617) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L689-L690)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphDay.PlayerProfilePlayGraphPlayed {
-   background-color: #1dd06d
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow.GameInformationButtonRowSecondary .JoinLobbyContainer .JoinLobbyInput {
+   height: 3.2rem
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L693-L694` → after: `L620-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L620-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L620-L622) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L693-L694)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphDay.PlayerProfilePlayGraphOutside {
-   visibility: hidden
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow.GameInformationButtonRowSecondary .JoinLobbyContainer .JoinLobbyButton {
+   font-size: 1.5rem;
+   height: 3.2rem
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L697-L698` → after: `L625-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L625-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L625-L630) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L697-L698)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphDay.PlayerProfilePlayGraphSaved {
-   box-shadow: inset 0 0 0 2px #ffb914
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer {
+   --joinLobbyFontSize: 2.5rem;
+   display: flex;
+   height: 4.8rem;
+   max-width: 100%;
+   position: relative
```

#### 110. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L701-L702` → after: `L633-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L633-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L633-L640) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L701-L702)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphDay.PlayerProfilePlayGraphFrozen {
-   background-color: #3fd2f2
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyInputIcon {
+   color: #adadad;
+   font-size: 1.4rem;
+   left: .75rem;
+   pointer-events: none;
+   position: absolute;
+   top: calc(50% - var(--joinLobbyFontSize)*.25/2);
+   transform: translateY(-50%)
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L705-L706` → after: `L643-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L643-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L643-L660) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L705-L706)

```diff
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphDay.PlayerProfilePlayGraphShown {
-   outline: 1px solid #fff
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyInput {
+   background-image: linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12));
+   background-position: left .15rem top 0, left .15rem bottom calc(.25em + .2rem), left 0 top .15rem, right 0 top .15rem;
+   background-repeat: no-repeat;
+   background-size: calc(100% - .15rem) .15rem, calc(100% - .15rem) .15rem, .15rem calc(100% - .25em - .5rem), 0 calc(100% - .25em - .5rem);
+   border-bottom-right-radius: 0;
+   border-top-right-radius: 0;
+   border-width: .2rem .2rem 0;
+   box-shadow: inset 0 -.2rem 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + -.2rem) 0 0 #1d2540;
+   box-sizing: border-box;
+   flex: 0 100000 16rem;
+   font-size: var(--joinLobbyFontSize);
+   height: 4.8rem;
+   min-width: 8rem;
+   padding-bottom: calc(.25em + .2rem);
+   padding-left: 2.4rem;
+ ... (2 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L709-L712` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L663-L665) · [Before (L709-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L709-L712)

```diff
- .PlayerProfileTags {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyInput:focus {
+   --inputSlabEdge: #ffb914;
+   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
```

#### 113. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L715-L716` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L668-L669) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L715-L716)

```diff
- .PlayerProfileTags .PlayerProfileTagsTitle {
-   font-size: 1.25rem
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyInput {
+   border-right-width: 0
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L719` → after: `L672-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L672-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L672-L676) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L719)

```diff
- .PlayerProfileTags .PlayerProfileTagsList {
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyButton {
+   align-items: center;
+   border-bottom-left-radius: 0;
+   border-top-left-radius: 0;
+   box-sizing: border-box;
```

#### 115. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L721-L722` → after: `L678-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L678-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L678-L681) · [Before (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L721-L722)

```diff
-   flex-wrap: wrap;
-   gap: .5rem
+   font-size: 2.5rem;
+   height: 4.8rem;
+   justify-content: center;
+   min-width: 0
```

#### 116. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L725-L726` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L684-L685) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L725-L726)

```diff
- .PlayerProfileTags .PlayerProfileTag {
-   border: 1px solid #101010
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyButton .ButtonBody {
+   padding: 0 1rem
```

#### 117. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L729-L734` → after: `L688-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L688-L691) · [Before (L729-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L729-L734)

```diff
- @media(pointer:coarse) {
-   .PlayerProfileTags .PlayerProfileTag {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyButton .JoinLobbyButtonLabels {
+   display: grid;
+   grid-template-columns: minmax(0, max-content);
+   min-width: 0
```

#### 118. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L737-L740` → after: `L694-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L694-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L694-L700) · [Before (L737-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L737-L740)

```diff
- .PlayerProfileTags .PlayerProfileTag {
-   --tag-colour: #82b3f5;
-   --tag-border: rgba(88, 153, 241, .6);
-   --tag-tint: rgba(41, 115, 214, .22)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyButton .JoinLobbyButtonLabels>* {
+   grid-area: 1/1;
+   min-width: 0;
+   overflow-x: hidden;
+   text-align: center;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 119. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L743-L746` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L703-L704) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L743-L746)

```diff
- .PlayerProfileTags .PlayerProfileTag.PlayerProfileTagEpic {
-   --tag-colour: #cd9cea;
-   --tag-border: rgba(165, 77, 217, .7);
-   --tag-tint: rgba(109, 40, 149, .4)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .GameInformationButtonRow .JoinLobbyContainer .JoinLobbyButton .JoinLobbyButtonLabels .JoinLobbyButtonLabelReserve {
+   visibility: hidden
```

#### 120. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L749-L752` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L707-L709) · [Before (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L749-L752)

```diff
- .PlayerProfileTags .PlayerProfileTag.PlayerProfileTagLegendary {
-   --tag-colour: #ffce5b;
-   --tag-border: rgba(255, 185, 20, .6);
-   --tag-tint: rgba(179, 130, 14, .3)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopLeft .GameInformationTopLeftBody .GameInformationButtonRows .LobbyCollection {
+   align-items: center;
+   justify-content: center
```

#### 121. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L755-L768` → after: `L712-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L712-L714) · [Before (L755-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L755-L768)

```diff
- .PlayerProfileTags .PlayerProfileTag {
-   background: linear-gradient(180deg, var(--tag-tint), rgba(57, 73, 128, .4) 80%);
-   border-color: var(--tag-border);
-   color: var(--tag-colour);
-   cursor: pointer;
-   font: inherit;
-   font-size: .9rem;
-   font-weight: 700;
-   letter-spacing: inherit;
-   line-height: 1.2;
-   max-width: 100%;
-   overflow-wrap: anywhere;
-   padding: .35rem .7rem;
-   text-align: left
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopRight {
+   position: relative;
+   z-index: 2
```

#### 122. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L771-L773` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L717-L719) · [Before (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L771-L773)

```diff
- @media(hover:hover) {
-   .PlayerProfileTags .PlayerProfileTag:hover {
-     border-color: var(--tag-colour)
+ @media screen and (max-height:720px) {
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopRight {
+     flex: 160px 0 1
```

#### 123. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L777-L783` → after: `L723-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L723-L726) · [Before (L777-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L777-L783)

```diff
- .PlayerProfileTags .PlayerProfileTag.pad-focused {
-   border-color: var(--tag-colour)
- }
- 
- @media(hover:none) {
-   .PlayerProfileTags .PlayerProfileTag:active {
-     border-color: var(--tag-colour)
+ @media screen and (min-height:720px) {
+   .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopRight {
+     flex: 300px 0 1;
+     min-height: 600px
```

#### 124. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L787-L802` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L730-L733) · [Before (L787-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L787-L802)

```diff
- .PlayerProfileTagPopup .PlayerProfileTagDetail {
-   --tag-colour: #82b3f5;
-   --tag-border: rgba(88, 153, 241, .6);
-   --tag-tint: rgba(41, 115, 214, .22)
- }
- 
- .PlayerProfileTagPopup .PlayerProfileTagDetail.PlayerProfileTagEpic {
-   --tag-colour: #cd9cea;
-   --tag-border: rgba(165, 77, 217, .7);
-   --tag-tint: rgba(109, 40, 149, .4)
- }
- 
- .PlayerProfileTagPopup .PlayerProfileTagDetail.PlayerProfileTagLegendary {
-   --tag-colour: #ffce5b;
-   --tag-border: rgba(255, 185, 20, .6);
-   --tag-tint: rgba(179, 130, 14, .3)
+ .GameInformation .GameInformationInner .GameInformationTop .GameInformationTopRight .GameInformationTopRightInner {
+   position: absolute;
+   right: 0;
+   top: 0
```

#### 125. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L805-L807` → after: `L736-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L736-L737) · [Before (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L805-L807)

```diff
- .PlayerProfileTagPopup .PlayerProfileTagDetail {
-   text-wrap: balance;
-   align-items: center;
+ .GameInformation .GameInformationInner .GameInformationBottom {
+   align-items: flex-start;
```

#### 126. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L810-L814` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L740-L743) · [Before (L810-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L810-L814)

```diff
-   font-size: 1rem;
-   gap: .4rem;
-   max-width: 22rem;
-   padding: 2.4rem 1rem .75rem;
-   text-align: center
+   min-width: 0;
+   position: relative;
+   width: 100%;
+   z-index: 2
```

#### 127. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L817-L818` → after: `L746-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L746-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L746-L750) · [Before (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L817-L818)

```diff
- .PlayerProfileTagPopup .PlayerProfileTagDetail .PlayerProfileTagDetailRarity {
-   font-size: .8rem
+ .GameInformation .GameInformationPageContentAnchor {
+   flex-shrink: 0;
+   height: 0;
+   position: relative;
+   width: 100%
```

#### 128. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L821-L826` → after: `L753-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L753-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L753-L756) · [Before (L821-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L821-L826)

```diff
- .PlayerProfileTagPopup .PlayerProfileTagDetail .PlayerProfileTagDetailName {
-   color: var(--tag-colour);
-   font-size: 1.35rem;
-   font-weight: 700;
-   line-height: 1.2
- }
+ @keyframes rainbowShimmer {
+   0% {
+     transform: translateX(0)
+   }
```

#### 129. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L828-L829` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L758-L760) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L828-L829)

```diff
- .PlayerProfileTagPopup .PlayerProfileTagDetail .PlayerProfileTagDetailDescription {
-   color: #fff
+   to {
+     transform: translateX(88.88889%)
+   }
```

#### 130. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L832-L834` → after: `L763-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L763-L766) · [Before (L832-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L832-L834)

```diff
- .PlayerProfileTagPopup .PlayerProfileTagDetail .PlayerProfileTagDetailHolder {
-   color: var(--tag-colour);
-   font-weight: 700
+ @keyframes rainbowShimmerPosition {
+   to {
+     background-position: -200% 0
+   }
```

#### 131. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L837-L840` → after: `L769-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L769-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L769-L772) · [Before (L837-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L837-L840)

```diff
- .PlayerProfileTagPopup .PlayerProfileTagDetail .PlayerProfileTagDetailHolders {
-   color: #d2d2d2;
-   font-size: .9rem
- }
+ @keyframes fadeIn {
+   0% {
+     opacity: 0
+   }
```

#### 132. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L842-L852` → after: `L774-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L774-L776) · [Before (L842-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L842-L852)

```diff
- .PlayerProfilePrivacyRow {
-   align-items: center;
-   box-sizing: border-box;
-   cursor: pointer;
-   display: flex;
-   gap: .85rem;
-   max-width: 50rem;
-   min-height: 3.9rem;
-   padding: 0 .85rem;
-   text-align: left;
-   width: 100%
+   to {
+     opacity: 1
+   }
```

#### 133. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L855-L857` → after: `L779-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L779-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L779-L782) · [Before (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L855-L857)

```diff
- @media(hover:hover) {
-   .PlayerProfilePrivacyRow:hover {
-     --boxBackground: #394980
+ @keyframes fadeInScaleUp {
+   0% {
+     opacity: 0;
+     transform: scale(.6)
```

#### 134. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L861-L863` → after: `L785-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L785-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L785-L788) · [Before (L861-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L861-L863)

```diff
- .PlayerProfilePrivacyRow.pad-focused {
-   --boxBackground: #394980
- }
+   50% {
+     opacity: 1;
+     transform: scale(1.1)
+   }
```

#### 135. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L865-L867` → after: `L790-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L790-L792) · [Before (L865-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L865-L867)

```diff
- @media(hover:none) {
-   .PlayerProfilePrivacyRow:active {
-     --boxBackground: #394980
+   to {
+     opacity: 1;
+     transform: scale(1)
```

#### 136. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L871-L874` → after: `L796-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L796-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L796-L800) · [Before (L871-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L871-L874)

```diff
- .PlayerProfilePrivacyRow:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
- }
+ @keyframes fadeInScaleUpNoOversize {
+   0% {
+     opacity: 0;
+     transform: scale(.8)
+   }
```

#### 137. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L876-L884` → after: `L802-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L802-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L802-L805) · [Before (L876-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L876-L884)

```diff
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowIcon {
-   align-items: center;
-   color: #ffb914;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.2rem;
-   height: 2.5rem;
-   justify-content: center;
-   width: 2.5rem
+   to {
+     opacity: 1;
+     transform: scale(1)
+   }
```

#### 138. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L887-L892` → after: `L808-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L808-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L808-L827) · [Before (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L887-L892)

```diff
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowText {
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-width: 0;
-   padding: .7rem 0
+ @keyframes shake {
+   0% {
+     rotate: 3deg
+   }
+ 
+   5% {
+     rotate: -2deg
+   }
+ 
+   10% {
+     rotate: 2deg
+   }
+ 
+   15% {
+     rotate: -3deg
+   }
+ ... (4 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L895-L897` → after: `L830-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L830-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L830-L837) · [Before (L895-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L895-L897)

```diff
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowText .PlayerProfilePrivacyRowSubtitle {
-   color: #d2d2d2;
-   font-size: .85rem
+ @keyframes loadingShimmer {
+   0% {
+     transform: translateX(-66.6666666667%)
+   }
+ 
+   to {
+     transform: none
+   }
```

#### 140. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L900-L902` → after: `L840-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L840-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L840-L849) · [Before (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L900-L902)

```diff
- .PlayerProfilePrivacyRow .PlayerProfilePrivacyRowArrow {
-   color: #d2d2d2;
-   flex-shrink: 0
+ @keyframes topRightStackIn {
+   0% {
+     opacity: 0;
+     transform: translateX(1.5rem)
+   }
+ 
+   to {
+     opacity: 1;
+     transform: translateX(0)
+   }
```

#### 141. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L905-L909` → after: `L852-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L852-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L852-L865) · [Before (L905-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L905-L909)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   max-width: min(90vw, 40rem)
+ .GameEventPanel {
+   align-self: stretch;
+   flex: 0 1 24rem;
+   margin: 1rem 1rem 3rem 0;
+   min-width: 15rem;
+   position: relative;
+   z-index: 3
+ }
+ 
+ @media(orientation:portrait) {
+   .GameEventPanel {
+     flex-basis: 100%;
+     margin: 0 0 1rem
+   }
```

#### 142. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L912` → after: `L868-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L868-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L868-L875) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L912)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections {
+ .GameEventPanel .GameEventPanelCard {
+   --boxArt: linear-gradient(160deg, #2a1b3f, #22283b);
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
+   box-sizing: border-box;
+   color: #fff;
```

#### 143. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L916` → after: `L879-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L879-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L879-L884) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L916)

```diff
-   padding-top: .5rem
+   left: 0;
+   padding: 1rem 1.25rem;
+   position: absolute;
+   right: 0;
+   text-align: left;
+   top: 0
```

#### 144. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L919-L923` → after: `L887-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L887-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L887-L894) · [Before (L919-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L919-L923)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .4rem
+ .GameEventPanel .GameEventPanelCard:after {
+   content: "";
+   height: calc(var(--home-page-ad-clearance, 0px) + 3rem);
+   left: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 100%;
+   width: 1px
```

#### 145. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L926-L928` → after: `L897-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L897-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L897-L900) · [Before (L926-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L926-L928)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection .PlayerProfilePrivacySectionLabel {
-   font-size: 1.25rem;
-   text-align: start
+ @media(orientation:portrait) {
+   .GameEventPanel .GameEventPanelCard {
+     position: relative
+   }
```

#### 146. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L931-L935` → after: `L903-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L903-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L903-L906) · [Before (L931-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L931-L935)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection .SegmentedToggle {
-   display: grid;
-   font-size: 1.25rem;
-   grid-auto-columns: minmax(0, 1fr);
-   grid-auto-flow: column;
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo {
+   display: flex;
+   flex-direction: column;
+   gap: .6rem;
```

#### 147. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L939-L942` → after: `L910-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L910-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L910-L916) · [Before (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L939-L942)

```diff
- .PromptGenericPopup.PlayerProfilePrivacyPopup .PlayerProfilePrivacySections .PlayerProfilePrivacySection .SegmentedToggle .SegmentedToggleOption {
-   min-width: 0;
-   overflow-wrap: anywhere;
-   padding-inline: .4em
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: .9rem;
+   font-weight: 800;
+   gap: .75rem
```

#### 148. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L945` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L919) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L945)

```diff
- .MetaInventoryItemArt {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus .GameEventPanelLive {
```

#### 149. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L947` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L921) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L947)

```diff
-   background-color: #2e3a66;
+   background: linear-gradient(125deg, #cc7522, #ff922b);
```

#### 150. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L949-L954` → after: `L923-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L923-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L923-L925) · [Before (L949-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L949-L954)

```diff
-   flex-shrink: 0;
-   font-size: 2.6rem;
-   height: 4.5rem;
-   justify-content: center;
-   position: relative;
-   width: 4.5rem
+   gap: .4rem;
+   padding: .2rem .6rem;
+   text-transform: uppercase
```

#### 151. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L957-L960` → after: `L928-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L928-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L928-L932) · [Before (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L957-L960)

```diff
- .MetaInventoryItemArt .MetaInventoryItemArtPicture {
-   height: 85%;
-   object-fit: contain;
-   width: 85%
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus .GameEventPanelLive .GameEventPanelLiveDot {
+   animation: GameBadgeLivePulse 1.6s ease-in-out infinite;
+   background-color: #fff;
+   height: .45rem;
+   width: .45rem
```

#### 152. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L963` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L935) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L963)

```diff
- .MetaInventoryItemArt .SeasonPassRewardIcon {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus .GameEventPanelEndsIn {
```

#### 153. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L966-L968` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L939) · [Before (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L966-L968)

```diff
-   height: 100%;
-   justify-content: center;
-   width: 100%
+   gap: .5rem
```

#### 154. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L971-L979` → after: `L942-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L942-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L942-L945) · [Before (L971-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L971-L979)

```diff
- .MetaInventoryItemArt .MetaInventoryItemCount {
-   background-color: #2e3a66;
-   border: 1px solid #101010;
-   bottom: -.4rem;
-   font-size: .95rem;
-   line-height: 1.4;
-   padding: 0 .3rem;
-   position: absolute;
-   right: -.4rem
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelTitle {
+   font-size: 1.4rem;
+   line-height: 1.1em;
+   margin: 0
```

#### 155. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L982-L987` → after: `L948-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L948-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L948-L956) · [Before (L982-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L982-L987)

```diff
- .MetaInventoryPage {
-   animation-duration: .3s;
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelDescription {
+   color: #d2d2d2;
+   font-size: .9rem;
+   line-height: 1.3em;
+   margin: 0
+ }
+ 
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize {
+   background-color: rgba(0, 0, 0, .25);
```

#### 156. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L990-L992` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L959-L960) · [Before (L990-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L990-L992)

```diff
-   gap: .5rem;
-   isolation: isolate;
-   min-height: 100%
+   gap: .6rem;
+   padding: .6rem
```

#### 157. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L995-L997` → after: `L963-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L963-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L963-L971) · [Before (L995-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L995-L997)

```diff
- .MetaInventoryPage .MetaInventoryPageBackground {
-   background-color: #1d2540;
-   inset: 0;
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelPrizeSummary {
+   align-items: center;
+   display: flex;
+   gap: .75rem
+ }
+ 
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelPrizeSummary .GameEventPanelPrizePreview {
+   flex-shrink: 0;
+   height: 3.25rem;
```

#### 158. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L999-L1001` → after: `L973-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L973-L974) · [Before (L999-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L999-L1001)

```diff
-   pointer-events: none;
-   position: absolute;
-   z-index: -1
+   position: relative;
+   width: 5.5rem
```

#### 159. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1004-L1012` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L977) · [Before (L1004-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1004-L1012)

```diff
- .MetaInventoryPage .MetaInventoryPageBackground .MetaInventoryPageBackgroundTexture {
-   -ms-interpolation-mode: nearest-neighbor;
-   background-position: 50%;
-   background-size: 8rem;
-   filter: brightness(.6);
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelPrizeSummary .GameEventPanelPrizePreview .PackBackground {
```

#### 160. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1017-L1018` → after: `L982-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L982-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L982-L988) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1017-L1018)

```diff
- .MetaInventoryPage .MetaInventoryPageHeader {
-   align-items: center;
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelPrizeSummary .GameEventPanelPrizePreview .GameEventPanelPrizeImage {
+   height: 100%;
+   object-fit: contain;
+   width: 100%
+ }
+ 
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelPrizeSummary .GameEventPanelPrizeText {
```

#### 161. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1020` → after: `L990-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L990-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L990-L992) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1020)

```diff
-   padding: .6rem .75rem
+   flex-direction: column;
+   gap: .15rem;
+   min-width: 0
```

#### 162. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1023-L1026` → after: `L995-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L995-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L995-L999) · [Before (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1023-L1026)

```diff
- .MetaInventoryPage .MetaInventoryPageHeader .BackButton {
-   font-size: 1.5rem;
-   padding-left: .3rem;
-   position: relative
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelPrizeSummary .GameEventPanelPrizeText .GameEventPanelPrizeLabel {
+   color: #ff922b;
+   font-size: .75rem;
+   font-weight: 800;
+   text-transform: uppercase
```

#### 163. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1029-L1034` → after: `L1002-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1002-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1002-L1005) · [Before (L1029-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1029-L1034)

```diff
- @media(pointer:coarse) {
-   .MetaInventoryPage .MetaInventoryPageHeader .BackButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelPrizeSummary .GameEventPanelPrizeText .GameEventPanelPrizeName {
+   font-size: 1rem;
+   font-weight: 800;
+   line-height: 1.2em
```

#### 164. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1037-L1038` → after: `L1008-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1008-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1008-L1009) · [Before (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1037-L1038)

```diff
- .MetaInventoryPage .MetaInventoryPageBody {
-   box-sizing: border-box;
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals {
+   border-top: 1px solid hsla(0, 0%, 100%, .1);
```

#### 165. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1041-L1043` → after: `L1012-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1012-L1013) · [Before (L1041-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1041-L1043)

```diff
-   gap: 1.5rem;
-   padding: 0 1.5rem 2rem;
-   width: 100%
+   gap: .4rem;
+   padding-top: .5rem
```

#### 166. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1046-L1049` → after: `L1016-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1016-L1019) · [Before (L1046-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1046-L1049)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MetaInventoryPage .MetaInventoryPageBody {
-     padding: 0 .75rem 1.5rem
-   }
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals .GameEventPanelGoalsHeading {
+   font-size: .85rem;
+   font-weight: 800;
+   margin-bottom: .35rem
```

#### 167. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1052` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1022) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1052)

```diff
- .MetaInventoryPage .MetaInventoryPageBody .MetaInventoryPageTitle {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals .GameEventPanelGoalRow {
```

#### 168. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1055-L1058` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1025) · [Before (L1055-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1055-L1058)

```diff
-   font-size: 2rem;
-   font-weight: inherit;
-   gap: .6rem;
-   margin: 0
+   gap: .6rem
```

#### 169. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1061-L1069` → after: `L1028-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1028-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1028-L1033) · [Before (L1061-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1061-L1069)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 2rem;
-   gap: .75rem;
-   justify-content: center;
-   min-height: 50vh;
-   text-align: center
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals .GameEventPanelGoalRow .GameEventPanelGoalsOr {
+   color: #d2d2d2;
+   flex-shrink: 0;
+   font-size: .7rem;
+   font-weight: 800;
+   text-transform: uppercase
```

#### 170. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1072-L1074` → after: `L1036-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1036-L1042) · [Before (L1072-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1072-L1074)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals .GameEventPanelGoalRow .GameEventPanelGoal {
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   font-size: .8rem;
+   gap: .25rem;
+   min-width: 0
```

#### 171. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1077-L1079` → after: `L1045-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1045-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1045-L1048) · [Before (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1077-L1079)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageEmptyIcon {
-   height: 6rem;
-   width: 6rem
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals .GameEventPanelGoalRow .GameEventPanelGoal .GameEventPanelGoalLabel {
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 172. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1082-L1083` → after: `L1051-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1051-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1051-L1055) · [Before (L1082-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1082-L1083)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageText {
-   font-size: 1.25rem
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals .GameEventPanelGoalRow .GameEventPanelGoal .GameEventPanelGoalBar {
+   background-color: hsla(0, 0%, 100%, .12);
+   height: 1.1rem;
+   overflow: hidden;
+   position: relative
```

#### 173. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1086-L1089` → after: `L1058-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1058-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1058-L1061) · [Before (L1086-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1086-L1089)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageNote {
-   color: #d2d2d2;
-   font-size: 1.1rem;
-   max-width: 30rem
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals .GameEventPanelGoalRow .GameEventPanelGoal .GameEventPanelGoalBar .GameEventPanelGoalBarFill {
+   background: linear-gradient(90deg, #cc7522, #ff922b);
+   height: 100%;
+   transition: width .6s ease-out
```

#### 174. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1092` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1064-L1066) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1092)

```diff
- .MetaInventoryPage .MetaInventorySections {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelInfo .GameEventPanelPrize .GameEventPanelGoals .GameEventPanelGoalRow .GameEventPanelGoal .GameEventPanelGoalBar .GameEventPanelGoalCount {
+   font-feature-settings: "tnum";
+   align-items: center;
```

#### 175. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1094-L1095` → after: `L1068-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1068-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1068-L1074) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1094-L1095)

```diff
-   flex-direction: column;
-   gap: 1.5rem
+   font-size: .7rem;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   inset: 0;
+   justify-content: center;
+   line-height: 1;
+   position: absolute
```

#### 176. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1098` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1077) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1098)

```diff
- .MetaInventoryPage .MetaInventorySection {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard {
```

#### 177. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1101` → after: `L1080-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1080-L1081) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1101)

```diff
-   gap: .75rem
+   gap: .4rem;
+   min-width: 0
```

#### 178. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1104-L1105` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1084-L1085) · [Before (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1104-L1105)

```diff
- .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle {
-   align-items: baseline;
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelLeaderboardHeader {
+   align-items: center;
```

#### 179. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1108-L1110` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1088-L1090) · [Before (L1108-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1108-L1110)

```diff
-   font-size: 1.25rem;
-   gap: .25rem 1rem;
-   margin: 0
+   gap: .5rem;
+   justify-content: space-between;
+   margin-bottom: .25rem
```

#### 180. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1113-L1115` → after: `L1093-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1093-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1093-L1095) · [Before (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1113-L1115)

```diff
- .MetaInventoryPage .MetaInventorySection .MetaInventorySectionTitle .MetaInventorySectionNote {
-   color: #1dd06d;
-   font-size: 1rem
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelLeaderboardHeader .GameEventPanelLeaderboardTitle {
+   font-size: 1.1rem;
+   margin: 0
```

#### 181. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1118-L1122` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1098-L1099) · [Before (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1118-L1122)

```diff
- .MetaInventoryPage .MetaInventorySection .MetaInventoryGrid {
-   grid-gap: 1rem;
-   display: grid;
-   gap: 1rem;
-   grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr))
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelLeaderboardHeader .SegmentedToggle {
+   font-size: .8rem
```

#### 182. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1125-L1133` → after: `L1102-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1102-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1102-L1104) · [Before (L1125-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1125-L1133)

```diff
- .MetaInventoryItem {
-   align-items: center;
-   background-color: #394980;
-   border: 2px solid #101010;
-   cursor: pointer;
-   display: flex;
-   gap: 1.2rem;
-   padding: 1rem;
-   position: relative
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelLeaderboardHeader .SegmentedToggle .SegmentedToggleOption {
+   min-width: 0;
+   padding: .3em .7em
```

#### 183. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1136-L1139` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1107-L1111) · [Before (L1136-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1136-L1139)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MetaInventoryItem {
-     flex-wrap: wrap
-   }
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelLeaderboardLoader {
+   display: flex;
+   font-size: 2rem;
+   justify-content: center;
+   padding: 1.5rem 0
```

#### 184. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1142-L1143` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1114-L1115) · [Before (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1142-L1143)

```diff
- .MetaInventoryItem .MetaInventoryItemNew {
-   background: linear-gradient(125deg, #14924c, #1dd06d);
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelLeaderboardMessage {
+   color: #d2d2d2;
```

#### 185. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1145-L1151` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1117) · [Before (L1145-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1145-L1151)

```diff
-   font-weight: 700;
-   left: -.6rem;
-   padding: .05rem .5rem;
-   position: absolute;
-   top: -.6rem;
-   white-space: nowrap;
-   z-index: 1
+   min-height: 3rem
```

#### 186. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1154` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1120) · [Before (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1154)

```diff
- .MetaInventoryItem .MetaInventoryItemText {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelRows {
```

#### 187. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1158-L1164` → after: `L1123-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1123-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1123-L1126) · [Before (L1158-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1158-L1164)

```diff
-   gap: .2rem;
-   min-width: 0;
-   overflow-wrap: anywhere
- }
- 
- .MetaInventoryItem .MetaInventoryItemText .MetaInventoryItemTitle {
-   font-size: 1.4rem
+   gap: .3rem;
+   list-style: none;
+   margin: 0;
+   padding: 0
```

#### 188. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1167` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1129-L1131) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1167)

```diff
- .MetaInventoryItem .MetaInventoryItemActionSlot {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelRow {
+   align-items: center;
+   background-color: hsla(0, 0%, 100%, .06);
```

#### 189. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1169` → after: `L1133-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1133-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1133-L1136) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1169)

```diff
-   flex-shrink: 0
+   gap: .6rem;
+   min-height: 2.6rem;
+   padding: .2rem .6rem;
+   position: relative
```

#### 190. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1172-L1175` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1139-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1139-L1140) · [Before (L1172-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1172-L1175)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MetaInventoryItem .MetaInventoryItemActionSlot {
-     margin-left: auto
-   }
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelRow.GameEventPanelRowTop .GameEventPanelRank {
+   color: #ffb914
```

#### 191. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1178-L1179` → after: `L1143-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1143-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1143-L1145) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1178-L1179)

```diff
- .MetaInventoryItem .MetaInventoryItemAction {
-   font-size: 1.2rem
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelRow.GameEventPanelRowOwn {
+   background-color: rgba(255, 146, 43, .2);
+   box-shadow: inset 0 0 0 1px #ff922b
```

#### 192. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1182` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1148) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1182)

```diff
- .MetaInventoryItemDetail {
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelRow .GameEventPanelRank {
```

#### 193. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1184` → after: `L1150-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1150-L1152) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1184)

```diff
-   font-size: 1.1rem
+   flex-shrink: 0;
+   font-weight: 800;
+   width: 3.4rem
```

#### 194. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1187-L1191` → after: `L1155-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1155-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1155-L1158) · [Before (L1187-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1187-L1191)

```diff
- .MetaInventoryProfileRow {
-   display: flex;
-   flex-direction: column;
-   gap: .75rem;
-   max-width: 50rem
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelRow .GameEventPanelPlayer {
+   flex: 1 1;
+   font-weight: 800;
+   min-width: 0
```

#### 195. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1194-L1199` → after: `L1161-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1161-L1165) · [Before (L1194-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1194-L1199)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowTitle {
-   align-items: center;
-   display: flex;
-   font-size: 1.25rem;
-   gap: .5rem;
-   margin: 0
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelRow .GameEventPanelGain {
+   animation: GameEventPanelGainFade 2.5s ease-out forwards;
+   color: #1dd06d;
+   font-size: .85rem;
+   font-weight: 800
```

#### 196. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1202-L1232` → after: `L1168-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1168-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1168-L1171) · [Before (L1202-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1202-L1232)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink {
-   --boxEdgeWidth: 1px;
-   --boxRimWidth: 0.15rem;
-   --boxStripDepth: calc(0.25rem - 1px);
-   --boxLift: 0.15rem;
-   --boxSink: min(0.15rem, var(--boxStripDepth));
-   --boxEdgeColour: #101010;
-   --boxRimColour: hsla(0, 0%, 96%, .12);
-   --boxStripColour: #1d2540;
-   --boxOffset: 0px;
-   --boxArt: none;
-   --boxArtOrigin: padding-box;
-   --boxArtPosition: 0 0;
-   --boxArtSize: auto;
-   --boxArtRepeat: repeat;
-   align-items: center;
- ... (15 more removed lines; see GitHub link above)
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelRow .GameEventPanelScore {
+   color: #ffb347;
+   flex-shrink: 0;
+   font-weight: 800
```

#### 197. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1235-L1238` → after: `L1174-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1174-L1175) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1235-L1238)

```diff
- @media(hover:hover) {
-   .MetaInventoryProfileRow .MetaInventoryProfileRowLink:hover {
-     transform: scale(1.02)
-   }
+ .GameEventPanel .GameEventPanelCard .GameEventPanelLeaderboard .GameEventPanelOwnRow {
+   margin-top: .3rem
```

#### 198. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1241-L1243` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1178-L1181) · [Before (L1241-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1241-L1243)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink.pad-focused {
-   transform: scale(1.02)
- }
+ @media(orientation:portrait)and (max-width:600px) {
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelInfo {
+     display: contents
+   }
```

#### 199. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1245-L1247` → after: `L1183-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1183-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1183-L1185) · [Before (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1245-L1247)

```diff
- @media(hover:none) {
-   .MetaInventoryProfileRow .MetaInventoryProfileRowLink:active {
-     transform: scale(1.02)
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus,
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelInfo .GameEventPanelTitle {
+     order: -2
```

#### 200. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1251-L1254` → after: `L1188-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1188-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1188-L1190) · [Before (L1251-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1251-L1254)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink[data-pressing] {
-   transform: scale(.98);
-   transition: none
- }
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelInfo .GameEventPanelTitle {
+     margin-top: -.4rem
+   }
```

#### 201. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1256-L1265` → after: `L1192-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1192-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1192-L1194) · [Before (L1256-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1256-L1265)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowItems {
-   box-sizing: content-box;
-   display: flex;
-   flex: 1 1;
-   flex-wrap: wrap;
-   gap: .75rem;
-   height: 3.5rem;
-   min-width: 0;
-   overflow: hidden;
-   padding: 0 .4rem .4rem 0
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelLeaderboard {
+     order: -1
+   }
```

#### 202. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1268-L1271` → after: `L1197-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1197-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1197-L1213) · [Before (L1268-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1268-L1271)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowItems .MetaInventoryItemArt {
-   font-size: 2rem;
-   height: 3.5rem;
-   width: 3.5rem
+ @media(orientation:landscape)and (max-height:500px) {
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelInfo {
+     display: contents
+   }
+ 
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelInfo .GameEventPanelStatus,
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelInfo .GameEventPanelTitle {
+     order: -2
+   }
+ 
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelInfo .GameEventPanelTitle {
+     margin-top: -.4rem
+   }
+ 
+   .GameEventPanel:not(.GameEventPanelInPlace) .GameEventPanelCard .GameEventPanelLeaderboard {
+     order: -1
+ ... (1 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1274-L1279` → after: `L1216-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1216-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1216-L1233) · [Before (L1274-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1274-L1279)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   gap: .5rem
+ @keyframes GameEventPanelGainFade {
+   0% {
+     opacity: 0;
+     transform: translateY(.4rem)
+   }
+ 
+   15% {
+     opacity: 1;
+     transform: translateY(0)
+   }
+ 
+   75% {
+     opacity: 1
+   }
+ 
+   to {
+ ... (2 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1282-L1287` → after: `L1236-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1236-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1236-L1242) · [Before (L1282-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1282-L1287)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore .MetaInventoryProfileRowNew {
-   background: linear-gradient(125deg, #14924c, #1dd06d);
-   font-size: .95rem;
-   font-weight: 700;
-   padding: .05rem .5rem;
-   white-space: nowrap
+ .GameEventPanel.GameEventPanelInPlace {
+   box-sizing: border-box;
+   flex: none;
+   margin: 0 auto;
+   min-width: 0;
+   padding-inline: .5rem;
+   width: min(100%, 76rem)
```

#### 205. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1290-L1296` → after: `L1245-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1245-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1245-L1251) · [Before (L1290-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1290-L1296)

```diff
- .MetaInventoryGiftPopup {
-   display: flex;
-   flex-direction: column;
-   font-size: 1.25rem;
-   gap: .75rem;
-   min-width: min(80vw, 26rem);
-   white-space: normal
+ .GameEventPanel.GameEventPanelInPlace .GameEventPanelCard {
+   grid-gap: 1rem 1.5rem;
+   align-items: start;
+   display: grid;
+   gap: 1rem 1.5rem;
+   grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
+   position: relative
```

#### 206. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1299-L1303` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1254-L1255) · [Before (L1299-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1299-L1303)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupHead {
-   align-items: center;
-   display: flex;
-   gap: 1rem;
-   padding-right: 3rem
+ .GameEventPanel.GameEventPanelInPlace .GameEventPanelCard:after {
+   display: none
```

#### 207. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1306-L1308` → after: `L1258-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1258-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1258-L1261) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1306-L1308)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupHead .PromptGenericPopupTitle {
-   font-size: 1.5rem;
-   padding-bottom: .2rem
+ @media(max-width:700px), (orientation:portrait) {
+   .GameEventPanel.GameEventPanelInPlace .GameEventPanelCard {
+     grid-template-columns: minmax(0, 1fr)
+   }
```

#### 208. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1311-L1314` → after: `L1264-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1264-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1264-L1278) · [Before (L1311-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1311-L1314)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupName {
-   align-items: center;
-   display: flex;
-   gap: .5rem
+ .GamePageContent {
+   box-sizing: border-box;
+   color: #d2d2d2;
+   font-size: 1.3rem;
+   font-weight: 500;
+   left: 0;
+   line-height: 1.5;
+   margin: 0 auto;
+   max-width: 90rem;
+   padding: 1.5rem 0 calc(2rem + var(--home-page-ad-clearance, 0px));
+   position: absolute;
+   right: 0;
+   text-align: left;
+   top: 0;
+   z-index: 3
```

#### 209. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1317-L1319` → after: `L1281-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1281-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1281-L1286) · [Before (L1317-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1317-L1319)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupName .MetaInventoryGiftPopupInput {
-   flex: 1 1;
-   min-width: 0
+ .GamePageContent .GamePageContentColumns {
+   background-color: rgba(57, 73, 128, .4);
+   border-radius: 0;
+   column-gap: 3rem;
+   columns: 24rem 2;
+   padding: 1.5rem 2rem
```

#### 210. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1322-L1324` → after: `L1289-L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1289-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1289-L1292) · [Before (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1322-L1324)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupError {
-   color: #f39898;
-   font-size: 1.1rem
+ .GamePageContent .GamePageContentSection {
+   break-inside: avoid;
+   margin-bottom: 1.5rem;
+   page-break-inside: avoid
```

#### 211. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1327-L1335` → after: `L1295-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1295-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1295-L1299) · [Before (L1327-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1327-L1335)

```diff
- .MetaInventoryOwnedTag {
-   align-items: center;
-   background: #2e80ee;
-   color: #fff;
-   display: inline-flex;
-   font-size: .75rem;
-   gap: .25rem;
-   padding: .05rem .35rem;
-   white-space: nowrap
+ .GamePageContent .GamePageContentSection h2 {
+   color: #f6f6f6;
+   font-size: 1.5rem;
+   font-weight: 800;
+   margin: 0 0 .5rem
```

#### 212. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1338-L1344` → after: `L1302-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1302-L1303) · [Before (L1338-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1338-L1344)

```diff
- .MetaInventoryAddedLine,
- .MetaInventoryOwnedLine {
-   align-items: center;
-   color: #82b3f5;
-   display: flex;
-   font-size: .9rem;
-   gap: .4rem
+ .GamePageContent .GamePageContentSection p {
+   margin: 0 0 .75rem
```

#### 213. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1347-L1350` → after: `L1306-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1306-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1306-L1307) · [Before (L1347-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1347-L1350)

```diff
- .MetaInventoryTutorialText {
-   align-items: flex-start;
-   display: flex;
-   gap: .5rem
+ .GamePageContent .GamePageContentSection p:last-child {
+   margin-bottom: 0
```

#### 214. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1353-L1355` → after: `L1310-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1310-L1312) · [Before (L1353-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1353-L1355)

```diff
- .MetaInventoryTutorialText .ItemsIcon {
-   height: 1.5rem;
-   width: 1.5rem
+ .GamePageContent .GamePageContentSection ul {
+   margin: 0;
+   padding-left: 1.5rem
```

#### 215. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1358-L1361` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1315-L1316) · [Before (L1358-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1358-L1361)

```diff
- .MetaInventoryTutorialIcon {
-   height: 4rem;
-   margin: 0 auto;
-   width: 4rem
+ .GamePageContent .GamePageContentSection li+li {
+   margin-top: .25rem
```

#### 216. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1364-L1367` → after: `L1319-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1319-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1319-L1322) · [Before (L1364-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1364-L1367)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
+ .GamePageContent .GamePageContentFaq {
+   break-inside: auto;
+   page-break-inside: auto
+ }
```

#### 217. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1369-L1371` → after: `L1324-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1324-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1324-L1326) · [Before (L1369-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1369-L1371)

```diff
-   to {
-     transform: translateX(88.88889%)
-   }
+ .GamePageContent .GamePageContentFaq .GamePageContentFaqItem {
+   break-inside: avoid;
+   page-break-inside: avoid
```

#### 218. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1374-L1377` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1329-L1330) · [Before (L1374-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1374-L1377)

```diff
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
+ .GamePageContent .GamePageContentFaq .GamePageContentFaqItem+.GamePageContentFaqItem {
+   margin-top: .75rem
```

#### 219. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1380-L1383` → after: `L1333-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1333-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1333-L1338) · [Before (L1380-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1380-L1383)

```diff
- @keyframes fadeIn {
-   0% {
-     opacity: 0
-   }
+ .GamePageContent .GamePageContentFaq h3 {
+   color: #f6f6f6;
+   font-size: 1.3rem;
+   font-weight: 700;
+   margin: 0 0 .25rem
+ }
```

#### 220. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1385-L1387` → after: `L1340-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1340-L1342) · [Before (L1385-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1385-L1387)

```diff
-   to {
-     opacity: 1
-   }
+ .GamePageContent .GamePageContentSimilarGamesSection {
+   column-span: all;
+   margin-bottom: 0
```

#### 221. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1390-L1394` → after: `L1345-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1345-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1345-L1352) · [Before (L1390-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1390-L1394)

```diff
- @keyframes fadeInScaleUp {
-   0% {
-     opacity: 0;
-     transform: scale(.6)
-   }
+ .GamePageContent ul.GamePageContentSimilarGames {
+   grid-gap: .75rem;
+   display: grid;
+   gap: .75rem;
+   grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
+   list-style: none;
+   padding-left: 0
+ }
```

#### 222. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1396-L1399` → after: `L1354-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1354-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1354-L1356) · [Before (L1396-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1396-L1399)

```diff
-   50% {
-     opacity: 1;
-     transform: scale(1.1)
-   }
+ .GamePageContent ul.GamePageContentSimilarGames li+li {
+   margin-top: 0
+ }
```

#### 223. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1401-L1404` → after: `L1358-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1358-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1358-L1365) · [Before (L1401-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1401-L1404)

```diff
-   to {
-     opacity: 1;
-     transform: scale(1)
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   max-width: 100%;
+   min-height: 12rem;
+   width: 30rem
```

#### 224. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1407-L1411` → after: `L1368-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1368-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1368-L1373) · [Before (L1407-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1407-L1411)

```diff
- @keyframes fadeInScaleUpNoOversize {
-   0% {
-     opacity: 0;
-     transform: scale(.8)
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupLoader {
+   align-items: center;
+   display: flex;
+   justify-content: center;
+   min-height: 8rem
+ }
```

#### 225. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1413-L1416` → after: `L1375-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1375-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1375-L1379) · [Before (L1413-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1413-L1416)

```diff
-   to {
-     opacity: 1;
-     transform: scale(1)
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupError {
+   color: #f39898;
+   font-weight: 700;
+   padding: 1rem;
+   text-align: center
```

#### 226. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1419-L1422` → after: `L1382-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1382-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1382-L1387) · [Before (L1419-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1419-L1422)

```diff
- @keyframes shake {
-   0% {
-     rotate: 3deg
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupActions {
+   display: flex;
+   gap: 1rem;
+   justify-content: center;
+   margin-top: .5rem
+ }
```

#### 227. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1424-L1426` → after: `L1389-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1389-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1389-L1391) · [Before (L1424-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1424-L1426)

```diff
-   5% {
-     rotate: -2deg
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupActions .ApprovalInfoPopupActionButton {
+   font-size: 1.1rem
+ }
```

#### 228. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1428-L1430` → after: `L1393-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1393-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1393-L1398) · [Before (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1428-L1430)

```diff
-   10% {
-     rotate: 2deg
-   }
+ .GameApprovalInfoDetails {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem
+ }
```

#### 229. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1432-L1434` → after: `L1400-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1400-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1400-L1408) · [Before (L1432-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1432-L1434)

```diff
-   15% {
-     rotate: -3deg
-   }
+ .GameApprovalInfoDetails .GameApprovalInfoSummary {
+   align-items: center;
+   border-radius: 0;
+   display: flex;
+   font-size: 1.1rem;
+   font-weight: 700;
+   gap: .5rem;
+   padding: .5rem .75rem
+ }
```

#### 230. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1436-L1438` → after: `L1410-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1410-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1410-L1412) · [Before (L1436-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1436-L1438)

```diff
-   20% {
-     rotate: 0deg
-   }
+ .GameApprovalInfoDetails .GameApprovalInfoSummary .svg-inline--fa {
+   flex-shrink: 0;
+   font-size: 1.4rem
```

#### 231. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1441-L1444` → after: `L1415-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1415-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1415-L1417) · [Before (L1441-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1441-L1444)

```diff
- @keyframes loadingShimmer {
-   0% {
-     transform: translateX(-66.6666666667%)
-   }
+ .GameApprovalInfoDetails .GameApprovalInfoSummary.Passed {
+   background-color: rgba(20, 146, 76, .25)
+ }
```

#### 232. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1446-L1448` → after: `L1419-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1419-L1420) · [Before (L1446-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1446-L1448)

```diff
-   to {
-     transform: none
-   }
+ .GameApprovalInfoDetails .GameApprovalInfoSummary.Passed .svg-inline--fa {
+   color: #1dd06d
```

#### 233. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1451-L1455` → after: `L1423-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1423-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1423-L1425) · [Before (L1451-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1451-L1455)

```diff
- @keyframes topRightStackIn {
-   0% {
-     opacity: 0;
-     transform: translateX(1.5rem)
-   }
+ .GameApprovalInfoDetails .GameApprovalInfoSummary.Failed {
+   background-color: rgba(208, 44, 44, .25)
+ }
```

#### 234. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1457-L1460` → after: `L1427-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1427-L1428) · [Before (L1457-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1457-L1460)

```diff
-   to {
-     opacity: 1;
-     transform: translateX(0)
-   }
+ .GameApprovalInfoDetails .GameApprovalInfoSummary.Failed .svg-inline--fa {
+   color: #f39898
```

#### 235. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1463-L1466` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1431) · [Before (L1463-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1463-L1466)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent {
-   --boxEdgeColour: #ffb914;
-   --boxRimColour: #ffb914;
-   box-sizing: border-box;
+ .GameApprovalInfoDetails .GameApprovalInfoRows {
```

#### 236. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1469-L1472` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1434) · [Before (L1469-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1469-L1472)

```diff
-   gap: .75rem;
-   max-width: 50rem;
-   padding: 1rem 1.25rem 1.25rem;
-   width: 100%
+   gap: .4rem
```

#### 237. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1475` → after: `L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1437) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1475)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginHeadline {
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow {
```

#### 238. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1478-L1480` → after: `L1441-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1441-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1441-L1453) · [Before (L1478-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1478-L1480)

```diff
-   font-size: 1.5rem;
-   font-weight: 800;
-   gap: .6rem
+   gap: .6rem;
+   padding: .4rem .6rem
+ }
+ 
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow .svg-inline--fa {
+   flex-shrink: 0;
+   font-size: 1.1rem;
+   text-align: center;
+   width: 1.2rem
+ }
+ 
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow.Passed .svg-inline--fa {
+   color: #1dd06d
```

#### 239. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1483-L1485` → after: `L1456-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1456-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1456-L1457) · [Before (L1483-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1483-L1485)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginHeadline .PlayerProfileLoginHeadlineIcon {
-   color: #ffd572;
-   flex-shrink: 0
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow.Failed .svg-inline--fa {
+   color: #f39898
```

#### 240. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1488` → after: `L1460-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1460-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1460-L1473) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1488)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginBody {
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow .GameApprovalInfoRowText {
+   display: flex;
+   flex-direction: column;
+   flex-grow: 1;
+   gap: .05rem;
+   min-width: 0
+ }
+ 
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow .GameApprovalInfoRowText .GameApprovalInfoRowLabel {
+   font-size: .9rem;
+   font-weight: 700
+ }
+ 
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow .GameApprovalInfoRowText .GameApprovalInfoRowValue {
```

#### 241. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1490` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1475) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1490)

```diff
-   font-size: 1rem
+   font-size: .8rem
```

#### 242. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1493` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1478-L1479) · [Before (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1493)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody {
+   align-items: stretch;
```

#### 243. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1497-L1498` → after: `L1483-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1483-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1483-L1485) · [Before (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1497-L1498)

```diff
-   max-width: 50rem;
-   width: 100%
+   max-width: 100%;
+   min-height: 12rem;
+   width: 32rem
```

#### 244. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1501-L1506` → after: `L1488-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1488-L1489) · [Before (L1501-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1501-L1506)

```diff
- @media(pointer:coarse) {
-   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .PopupHeader {
+   margin-bottom: .75rem
```

#### 245. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1509` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1492) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1509)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupLoader {
```

#### 246. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1514-L1519` → after: `L1495-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1495-L1496) · [Before (L1514-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1514-L1519)

```diff
-   gap: .85rem;
-   max-width: 50rem;
-   min-height: 3.9rem;
-   padding: 0 .85rem;
-   text-align: left;
-   width: 100%
+   justify-content: center;
+   min-height: 8rem
```

#### 247. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1522-L1525` → after: `L1499-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1499-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1499-L1503) · [Before (L1522-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1522-L1525)

```diff
- @media(hover:hover) {
-   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:hover {
-     --boxBackground: #394980
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupHint {
+   font-size: .9rem;
+   margin: 0;
+   opacity: .75;
+   text-align: center
```

#### 248. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1528-L1529` → after: `L1506-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1506-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1506-L1510) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1528-L1529)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow.pad-focused {
-   --boxBackground: #394980
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupError {
+   color: #f39898;
+   font-weight: 700;
+   padding: 1rem;
+   text-align: center
```

#### 249. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1532-L1535` → after: `L1513-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1513-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1513-L1516) · [Before (L1532-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1532-L1535)

```diff
- @media(hover:none) {
-   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:active {
-     --boxBackground: #394980
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 250. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1538-L1540` → after: `L1519-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1519-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1519-L1536) · [Before (L1538-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1538-L1540)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .25);
+   border-radius: 0;
+   display: flex;
+   gap: .75rem;
+   padding: .6rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotThumbnail {
+   background-color: rgba(0, 0, 0, .4);
+   background-position: 50%;
+   background-size: cover;
+   flex-shrink: 0;
+   height: 3.5rem;
+   overflow: hidden;
+ ... (2 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1543` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1539) · [Before (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1543)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowIcon {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotThumbnail.FeaturedGamesPopupSlotThumbnailEmpty {
```

#### 252. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1545` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1541) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1545)

```diff
-   color: #ffb914;
+   border: .125rem dashed #838383;
```

#### 253. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1547-L1551` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1543) · [Before (L1547-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1547-L1551)

```diff
-   flex-shrink: 0;
-   font-size: 1.2rem;
-   height: 2.5rem;
-   justify-content: center;
-   width: 2.5rem
+   justify-content: center
```

#### 254. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1554` → after: `L1546-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1546-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1546-L1559) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1554)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotThumbnail.FeaturedGamesPopupSlotThumbnailEmpty .svg-inline--fa {
+   color: #949494;
+   font-size: 1.25rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotThumbnail.FeaturedGamesPopupSlotThumbnailEmpty.FeaturedGamesPopupSlotThumbnailBroken {
+   border-color: #e94646
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotThumbnail.FeaturedGamesPopupSlotThumbnailEmpty.FeaturedGamesPopupSlotThumbnailBroken .svg-inline--fa {
+   color: #f39898
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotText {
```

#### 255. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1558-L1559` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1562-L1564) · [Before (L1558-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1558-L1559)

```diff
-   min-width: 0;
-   padding: .7rem 0
+   flex-grow: 1;
+   gap: .1rem;
+   min-width: 0
```

#### 256. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1562` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1567) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1562)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText .PlayerProfileLoginRowSubtitle {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotText .FeaturedGamesPopupSlotLabel {
```

#### 257. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1564` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1569) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1564)

```diff
-   font-size: .85rem
+   font-size: .75rem
```

#### 258. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1567-L1570` → after: `L1572-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1572-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1572-L1577) · [Before (L1567-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1567-L1570)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowArrow {
-   color: #d2d2d2;
-   flex-shrink: 0;
-   transition: transform .15s
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotText .FeaturedGamesPopupSlotGame {
+   font-size: 1.1rem;
+   font-weight: 700;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 259. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1573-L1574` → after: `L1580-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1580-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1580-L1582) · [Before (L1573-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1573-L1574)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow[aria-expanded=true] .PlayerProfileLoginRowArrow {
-   transform: rotate(180deg)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotText .FeaturedGamesPopupSlotEmpty {
+   color: #d2d2d2;
+   font-size: .95rem
```

#### 260. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1577` → after: `L1585-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1585-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1585-L1587) · [Before (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1577)

```diff
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginOptions {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotText .FeaturedGamesPopupSlotMissing {
+   align-items: center;
+   color: #f39898;
```

#### 261. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1579-L1581` → after: `L1589-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1589-L1590) · [Before (L1579-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1579-L1581)

```diff
-   flex-direction: column;
-   gap: .75rem;
-   padding: 0 .25rem
+   font-size: .9rem;
+   gap: .4rem
```

#### 262. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1584-L1586` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1593) · [Before (L1584-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1584-L1586)

```diff
- .PlayerProfileLogin .PlayerProfileLoginSignOut {
-   align-items: center;
-   align-self: center;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotActions {
```

#### 263. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1588-L1590` → after: `L1595-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1595-L1596) · [Before (L1588-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1588-L1590)

```diff
-   font-size: 1.1rem;
-   gap: .5rem;
-   justify-content: center
+   flex-shrink: 0;
+   gap: .4rem
```

#### 264. `bundles/preprod.bloxd.io/chunks/css/172.css` (Changed code · before: `L1593-L1598` → after: `L1599-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5dfR1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fd6ccdb26468a0aedc1f21174765b21d76a775be417f0768acc2122e2a3ba5df) · [After (L1599-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/172.css#L1599-L1601) · [Before (L1593-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/172.css#L1593-L1598)

```diff
- @media(pointer:coarse) {
-   .PlayerProfileLogin .PlayerProfileLoginSignOut {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.FeaturedGamesPopup .FeaturedGamesPopupBody .FeaturedGamesPopupSlots .FeaturedGamesPopupSlot .FeaturedGamesPopupSlotActions .FeaturedGamesPopupSlotButton {
+   font-size: .95rem;
+   white-space: nowrap
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/176.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/176.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5)

#### 1. `bundles/preprod.bloxd.io/chunks/css/176.css` (Changed code · before: `L1-L2` → after: `L1-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5) · [After (L1-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/176.css#L1-L441) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/176.css#L1-L2)

```diff
- .WorldCodeAiExternalLink {
-   text-decoration: underline;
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
+ ... (425 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/178.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/178.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ffcd8223d7f8da9ba96784a4ce87f0c30b0618e8badc7859aea63c5cc7a73f7)

#### 1. `bundles/preprod.bloxd.io/chunks/css/178.css` (Changed code · before: `L1` → after: `L1-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ffcd8223d7f8da9ba96784a4ce87f0c30b0618e8badc7859aea63c5cc7a73f7R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ffcd8223d7f8da9ba96784a4ce87f0c30b0618e8badc7859aea63c5cc7a73f7) · [After (L1-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/178.css#L1-L182) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/178.css#L1)

```diff
- .AuthCallback {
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
+ ... (166 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/178.css` (Changed code · before: `L3-L6` → after: `L184-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ffcd8223d7f8da9ba96784a4ce87f0c30b0618e8badc7859aea63c5cc7a73f7R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ffcd8223d7f8da9ba96784a4ce87f0c30b0618e8badc7859aea63c5cc7a73f7) · [After (L184-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/178.css#L184-L225) · [Before (L3-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/178.css#L3-L6)

```diff
-   display: flex;
-   flex-direction: column;
-   height: 100vh;
-   height: 100dvh;
+   border-top: 1px solid hsla(0, 0%, 96%, .1);
+   column-gap: .6rem;
+   display: flex;
+   flex-wrap: wrap;
+   min-height: 2.5rem
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow:first-child {
+   border-top: none
+ }
+ 
+ @media(pointer:coarse) {
+   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow {
+     box-sizing: border-box;
+     min-height: 44px;
+     padding: .35rem 0
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/178.css` (Changed code · before: `L8-L13` → after: `L227-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ffcd8223d7f8da9ba96784a4ce87f0c30b0618e8badc7859aea63c5cc7a73f7R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2ffcd8223d7f8da9ba96784a4ce87f0c30b0618e8badc7859aea63c5cc7a73f7) · [After (L227-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/178.css#L227-L411) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/178.css#L8-L13)

```diff
-   width: 100vw
- }
- 
- .AuthCallback .LogoLoader {
-   font-size: 14rem
- }
+   width: 1.5rem
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-played {
+   color: #65dbf5
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-achievements {
+   color: #ffb914
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-published {
+   color: #b974e2
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-streakMilestone {
+ ... (169 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/213.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/213.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd)

#### 1. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L100` → after: `L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/213.css#L2685) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/213.css#L100)

```diff
- .Crosshair {
+ .MenuBarWallet {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L102` → after: `L2687-L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L2687-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/213.css#L2687-L2691) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/213.css#L102)

```diff
-   color: #fff;
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L104-L202` → after: `L2693-L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR2693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L2693-L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/213.css#L2693-L2703) · [Before (L104-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/213.css#L104-L202)

```diff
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
- }
- 
- .Crosshair.Touch {
-   font-size: max(1.3rem, 18px)
- ... (83 more removed lines; see GitHub link above)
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

#### 4. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L205-L207` → after: `L2706-L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR2706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L2706-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/213.css#L2706-L2709) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/213.css#L205-L207)

```diff
- .CrosshairShapes.CrosshairInPreview {
-   position: absolute;
-   z-index: auto
+ @media(max-width:600px) {
+   .MenuBarWallet {
+     height: max(4rem, 48px)
+   }
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L210-L214` → after: `L2712-L2715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L2712-L2715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/213.css#L2712-L2715) · [Before (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/213.css#L210-L214)

```diff
- .CrosshairShapes .CrosshairPart,
- .CrosshairShapes .CrosshairRing,
- .CrosshairShapes .CrosshairShapesOrigin,
- .CrosshairShapes .CrosshairShapesPress {
-   position: absolute
+ @media(hover:hover) {
+   .MenuBarWallet:hover {
+     background-color: #394980
+   }
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L217-L219` → after: `L2718-L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR2718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L2718-L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/213.css#L2718-L2719) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/213.css#L217-L219)

```diff
- .CrosshairShapes .CrosshairShapesPress {
-   left: 0;
-   top: 0
+ .MenuBarWallet.pad-focused {
+   background-color: #394980
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L222-L223` → after: `L2722-L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L2722-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/213.css#L2722-L2725) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/213.css#L222-L223)

```diff
- .CrosshairShapes.CrosshairSpreads [data-arm] {
-   transition: left .2s ease-out, top .2s ease-out
+ @media(hover:none) {
+   .MenuBarWallet:active {
+     background-color: #394980
+   }
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/213.css` (Changed code · before: `L226-L229` → after: `L2728-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cdR2728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-96ab10372e977bac2c60801216a4e5beaef8277302165d9b66c8a465838230cd) · [After (L2728-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/213.css#L2728-L2730) · [Before (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/213.css#L226-L229)

```diff
- .CrosshairShapes .CrosshairRing {
-   border-radius: 50%;
-   border-style: solid;
-   box-sizing: border-box
+ .MenuBarWallet[data-pressing] {
+   background-color: #3c4b68;
+   transition: none
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/270.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/270.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L1199` → after: `L100-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L100-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/270.css#L100-L116) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/270.css#L1199)

```diff
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus {
+ .AchievementIcon {
+   --achievement-tile: #2e80ee;
+   --achievement-tile-light: #5698f1;
+   --achievement-tile-dark: #2973d6;
+   background-color: var(--achievement-tile-dark);
+   box-sizing: border-box;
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
+ ... (1 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L1201-L1205` → after: `L118-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L118-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/270.css#L118-L152) · [Before (L1201-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/270.css#L1201-L1205)

```diff
-   flex-direction: column;
-   gap: .5rem
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceVersusTeams {
+   inset: 0 0 .185em;
+   justify-content: center;
+   position: absolute
+ }
+ 
+ .AchievementIcon .AchievementIconArt {
+   aspect-ratio: 1;
+   display: block;
+   height: auto;
+   overflow: visible;
+   width: 75%
+ }
+ 
+ .AchievementIcon .AchievementIconSecretMark {
+   color: #f6f6f6;
+   font-size: 1.1em;
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L1208-L1282` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/270.css#L159-L161) · [Before (L1208-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/270.css#L1208-L1282)

```diff
-   gap: .6rem
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceVs {
-   color: #d2d2d2;
-   flex: none;
-   font-size: 1.6rem;
-   font-style: italic;
-   font-weight: 900
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceCrest {
-   align-items: center;
-   background: linear-gradient(90deg, color-mix(in srgb, var(--team) 45%, #1d2540), #1d2540);
-   border: 1px solid #101010;
-   box-shadow: inset 0 .2rem 0 hsla(0, 0%, 96%, .1), .2rem .25rem 0 rgba(0, 0, 0, .32);
- ... (59 more removed lines; see GitHub link above)
+   font-size: .4em;
+   height: 2em;
+   justify-content: center;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/270.css` (Changed code · before: `L1284-L1311` → after: `L163-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e0de49cc5a50f579167de648f2f97c0553875e9aaa90c4636ec27293093c442c) · [After (L163-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/270.css#L163-L201) · [Before (L1284-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/270.css#L1284-L1311)

```diff
-   transition-duration: .9s;
-   transition-property: transform;
-   transition-timing-function: cubic-bezier(.2, .9, .3, 1)
- }
- 
- @media(prefers-reduced-motion:reduce) {
- 
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceTugBar .TeamRaceTugEdge,
-   .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceTugBar .TeamRaceTugFill {
-     transition: none
-   }
- }
- 
- .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceTugBar .TeamRaceTugFill {
-   background: linear-gradient(180deg, var(--team-light) -60%, var(--team) 55%, color-mix(in srgb, var(--team) 70%, #171d33));
-   transform-origin: left
- ... (12 more removed lines; see GitHub link above)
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
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/288.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/288.css` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912)

#### 1. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L1-L20` → after: `L1-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L1-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L1-L100) · [Before (L1-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L1-L20)

```diff
- .BedwarsBedIcon {
-   display: inline-grid;
-   flex: none;
-   height: 1.3em;
-   place-items: center;
-   vertical-align: middle;
-   width: 1.3em
- }
- 
- .BedwarsBedIcon .ItemTwoDRepresentation {
-   height: 100%;
-   width: 100%
- }
- 
- .BedwarsBedIcon.Gone {
-   filter: grayscale(1) brightness(.6)
- ... (4 more removed lines; see GitHub link above)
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
+ ... (84 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L23-L125` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L103-L104) · [Before (L23-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L23-L125)

```diff
-   gap: .3rem;
-   text-align: center
- }
- 
- .BedwarsResultHeading .BedwarsResultHeadingTitle {
-   color: #f39898;
-   letter-spacing: .05em;
-   text-transform: uppercase
- }
- 
- .BedwarsResultHeading.Won .BedwarsResultHeadingTitle {
-   color: #ffb914
- }
- 
- .BedwarsResultHeading .BedwarsResultHeadingWinner {
-   color: var(--teamText);
- ... (87 more removed lines; see GitHub link above)
+   max-height: 90vh;
+   max-height: 90dvh;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L127-L152` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L106) · [Before (L127-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L127-L152)

```diff
-   white-space: nowrap
- }
- 
- .MatchBoardOverlay .MatchBoard.BedwarsBoard .MatchBoardTable .MatchBoardTeam .BedwarsBoardBed {
-   color: #fff;
-   flex: none;
-   font-size: .75em
- }
- 
- @media(orientation:landscape)and (max-height:500px) {
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard {
-     font-size: max(1.1rem, 12px);
-     width: 100%
-   }
- 
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard .MatchBoardHeader .MatchBoardMeta,
- ... (10 more removed lines; see GitHub link above)
+   position: relative
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L156-L175` → after: `L110-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L110-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L110-L123) · [Before (L156-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L156-L175)

```diff
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard {
-     font-size: max(1.1rem, 12px);
-     width: 100%
-   }
- 
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard .MatchBoardHeader .MatchBoardMeta,
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard .MatchBoardHeader h2,
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard .MatchBoardTable .MatchBoardTeam .BedwarsBoardBed,
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard .MatchBoardTable thead th {
-     font-size: 12px
-   }
- 
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard,
-   .MatchBoardOverlay .MatchBoard.BedwarsBoard.BedwarsBoardCols3 {
-     --cols: 1
-   }
- ... (4 more removed lines; see GitHub link above)
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup:has(.OnboardingShort) {
+   box-sizing: border-box;
+   max-height: 100%;
+   padding-bottom: .75rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L178-L340` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L126-L128) · [Before (L178-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L178-L340)

```diff
-   gap: .2rem
- }
- 
- @media(max-height:450px) {
-   .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .BedwarsLobbyTeams .LobbyTeamHint {
-     display: none
-   }
- }
- 
- .LobbyStatusContainer .LobbyStatus .LobbyStatusRow .BedwarsLobbyTeams .BedwarsLobbyPads {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .3rem;
-   justify-content: center
- }
- 
- ... (147 more removed lines; see GitHub link above)
+   max-width: 75vw;
+   min-height: 0;
+   width: 60rem
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L344-L1146` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L132) · [Before (L344-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L344-L1146)

```diff
-   .BedwarsTopHud {
-     width: calc(100vw - 1rem)
-   }
- 
-   .BedwarsTopHud .BedwarsTopStatus {
-     align-self: stretch
-   }
- }
- 
- .BedwarsTopHud .BedwarsTeamStrip {
-   display: flex;
-   gap: max(.35rem, 3px);
-   max-width: 100%
- }
- 
- @media(pointer:coarse)and (orientation:landscape)and (max-height:500px) {
- ... (787 more removed lines; see GitHub link above)
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L1152` → after: `L138-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L138-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L138-L233) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L1152)

```diff
- .MatchReplayCard {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .PopupHeader {
+   margin-bottom: 1.5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingBody {
+   display: flex;
+   flex: 0 1 auto;
+   flex-direction: column;
+   gap: 1rem;
+   min-height: 0;
+   overflow-x: hidden;
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
+ }
+ 
+ ... (80 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L1154-L1175` → after: `L235-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L235-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L235-L282) · [Before (L1154-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L1154-L1175)

```diff
-   color: #fff;
-   display: flex;
-   gap: .75rem;
-   padding: .4rem .6rem .4rem 1rem;
-   pointer-events: auto
- }
- 
- .MatchReplayCard .MatchReplayCardText {
-   display: flex;
-   flex-direction: column;
-   min-width: 0
- }
- 
- .MatchReplayCard .MatchReplayCardText .MatchReplayCardTitle {
-   color: #ffce5b;
-   font-size: 1.5rem;
- ... (6 more removed lines; see GitHub link above)
+   background: none;
+   background-color: #3c4b68;
+   border: .2rem solid transparent;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   display: flex;
+   font: inherit;
+   justify-content: center;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   min-height: 44px;
+   padding: .5rem;
+   text-align: inherit;
+   text-shadow: inherit;
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L1177-L1186` → after: `L284-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L284-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L284-L318) · [Before (L1177-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L1177-L1186)

```diff
-   font-size: 1.3rem
- }
- 
- .MatchReplayCard .MatchReplayCardClose {
-   margin: -.4rem -.6rem -.4rem 0
- }
- 
- .MatchReplayCard .MatchReplayCardWatch {
-   flex-shrink: 0;
-   font-size: 1.7rem
+   cursor: pointer;
+   font: inherit;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
+ }
+ 
+ @media(hover:hover) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions:hover {
+     color: #fff
+   }
+ }
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L1190` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L322) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L1190)

```diff
-   .MatchReplayCard .MatchReplayCardWatch {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L1197-L1216` → after: `L329-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L329-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L329-L437) · [Before (L1197-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L1197-L1216)

```diff
- .MatchReplayCard .MatchReplayCardWatch .ButtonBody {
-   padding: .5rem 1.2rem
- }
- 
- .MatchReplayCard .MatchReplayCardWatch .MatchReplayCardKey {
-   font-size: 1rem;
-   margin-right: .5rem
- }
- 
- .MatchReplayCardStandalone {
-   left: 50%;
-   max-width: min(100% - 2rem, 50%);
-   pointer-events: none;
-   position: absolute;
-   top: max(18%, var(--below-hud, 0px));
-   transform: translateX(-50%);
- ... (4 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions {
+   align-items: center;
+   align-self: flex-start;
+   display: flex;
+   font-size: 1.2rem;
+   gap: .4rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore {
+   align-items: flex-start;
+   display: flex;
+   flex: none;
+   gap: 1.5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMorePreview {
+ ... (93 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L1220-L1420` → after: `L441-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L441-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L441-L477) · [Before (L1220-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L1220-L1420)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MatchReplayCardStandalone {
-     left: 1rem;
-     max-width: none;
-     right: 1rem;
-     top: max(27%, var(--below-hud, 0px));
-     transform: none
-   }
- 
-   .MatchReplayCardStandalone .MatchReplayCard {
-     flex-wrap: wrap;
-     gap: .5rem .75rem;
-     padding: .6rem .8rem
-   }
- 
-   .MatchReplayCardStandalone .MatchReplayCardText {
- ... (185 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInIcon {
+   color: #d2d2d2;
+   flex: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInText {
+   flex: 1 1 auto;
+   min-width: 0
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInButton {
+   flex: none;
+   font-size: 1.5rem
+ }
+ 
+ @media(pointer:coarse) {
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/288.css` (Changed code · before: `L1422-L1618` → after: `L479-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-091f0f481b875c4f876464ab4eb50fd48cfad3cd6a46928d9b635064b18bf912) · [After (L479-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/288.css#L479-L505) · [Before (L1422-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/288.css#L1422-L1618)

```diff
-   position: absolute;
-   top: -1.4rem
- }
- 
- .BedwarsResultsScreen .BedwarsResultsMvp .BedwarsResultsMvpHead {
-   font-size: 3rem;
-   isolation: isolate;
-   margin-bottom: .3em
- }
- 
- .BedwarsResultsScreen .BedwarsResultsMvp .BedwarsResultsMvpLabel {
-   color: #ffb914;
-   font-size: .85rem;
-   letter-spacing: .12em;
-   position: relative;
-   text-transform: uppercase
- ... (181 more removed lines; see GitHub link above)
+   min-width: 12rem
+ }
+ 
+ @media(pointer:coarse) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingFooter .OnboardingPrimaryButton {
+     min-height: 44px
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding.OnboardingShort .PopupHeader {
+   margin-bottom: .5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding.OnboardingShort .OnboardingBody,
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding.OnboardingShort .OnboardingNameField {
+   gap: .5rem
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/296.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/296.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-106472dd86f9caaab344e59c6042f42eb52b17016abccf1592b89fe800b637ce)

#### 1. `bundles/preprod.bloxd.io/chunks/css/296.css` (Changed code · before: `L1-L340` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-106472dd86f9caaab344e59c6042f42eb52b17016abccf1592b89fe800b637ceR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-106472dd86f9caaab344e59c6042f42eb52b17016abccf1592b89fe800b637ce) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/296.css#L1) · [Before (L1-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/296.css#L1-L340)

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
- ... (324 more removed lines; see GitHub link above)
+ .MobPreview {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/296.css` (Changed code · before: `L344-L353` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-106472dd86f9caaab344e59c6042f42eb52b17016abccf1592b89fe800b637ceR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-106472dd86f9caaab344e59c6042f42eb52b17016abccf1592b89fe800b637ce) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/296.css#L5-L8) · [Before (L344-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/296.css#L344-L353)

```diff
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadFill {
-   background-color: #ffb914;
-   box-shadow: inset 0 .2rem 0 #ffce5b;
-   height: 100%
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-   font-size: .95rem;
-   left: calc(var(--gifting-fill)*100%);
-   padding: .25rem .55rem;
+ .MobPreview .MobPreviewCanvas {
+   height: 100%;
+   inset: 0;
+   outline: none;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/297.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/297.css` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L1` → after: `L1-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L1-L128) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L1)

```diff
- .CharCustomisationBody {
+ @keyframes newPlayerDealRise {
+   0% {
+     opacity: 0;
+     translate: 0 .8rem
+   }
+ }
+ 
+ @keyframes newPlayerDealDrop {
+   0% {
+     opacity: 0;
+     translate: 0 -.6rem
+   }
+ }
+ 
+ @keyframes newPlayerDealPop {
+   0% {
+ ... (112 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L4` → after: `L131-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L131-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L131-L184) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L4)

```diff
-   height: 100%;
+   gap: .8rem
+ }
+ 
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .PopupHeader {
+   align-self: stretch
+ }
+ 
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPopupSub {
+   color: #ffce5b;
+   font-size: 1.45rem;
+   font-weight: 900;
+   text-align: center;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ }
+ 
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPopupSub .svg-inline--fa,
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L8` → after: `L188-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L188-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L188-L645) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L8)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner {
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPacks .NewPlayerDealPack {
+   animation: newPlayerDealSlide .35s cubic-bezier(.2, .9, .3, 1) .28s backwards;
+   background: rgba(57, 73, 128, .4);
+   isolation: isolate
+ }
+ 
+ @media(prefers-reduced-motion:reduce) {
+   .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPacks .NewPlayerDealPack {
+     animation: none
+   }
+ }
+ 
+ .NewPlayerDealPopupPanel .NewPlayerDealPopup .NewPlayerDealPacks .NewPlayerDealPack~.NewPlayerDealPack {
+   animation-delay: .36s
+ }
+ 
+ ... (442 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L11-L13` → after: `L656-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L656-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L656-L896) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L11-L13)

```diff
-   flex-grow: 1;
-   min-height: 0;
-   position: relative;
+   gap: 1rem;
+   min-width: 0;
+   padding: .4rem .8rem
+ }
+ 
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt {
+   align-items: center;
+   display: flex;
+   flex: 0 0 7rem;
+   height: 5.2rem;
+   justify-content: center;
+   position: relative
+ }
+ 
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt img {
+   max-height: 100%;
+ ... (225 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L17-L85` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L900-L901) · [Before (L17-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L17-L85)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper {
-   box-sizing: border-box;
-   flex-shrink: 0;
-   height: 100%;
-   isolation: isolate;
-   overflow-y: auto;
-   padding-bottom: 1rem;
-   scrollbar-gutter: stable;
-   width: 46rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSection {
-   content-visibility: auto;
-   contain-intrinsic-size: auto 40rem;
-   padding: 0 1.4rem 1rem
- }
- ... (53 more removed lines; see GitHub link above)
+ .NewPlayerDealBanner .NewPlayerDealBannerHead {
+   align-items: flex-start;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L88-L118` → after: `L904-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L904-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L904-L1006) · [Before (L88-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L88-L118)

```diff
-   gap: .25rem;
-   margin-bottom: .5rem;
-   padding: .5rem .75rem;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .EmoteLoadoutSummary .EmoteLoadoutSummaryText {
-   font-size: 1.4rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .EmoteLoadoutSummary .EmoteLoadoutSummaryHint {
-   color: #d2d2d2;
-   font-size: 1.1rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationActions {
- ... (15 more removed lines; see GitHub link above)
+   gap: .35rem
+ }
+ 
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle {
+   font-size: 1.8rem;
+   font-weight: 900;
+   line-height: 1.1;
+   text-shadow: -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d33, 1px -1px 0 #171d33, 1px 0 0 #171d33, 1px 1px 0 #171d33
+ }
+ 
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle .svg-inline--fa,
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle.svg-inline--fa {
+   paint-order: stroke fill
+ }
+ 
+ .NewPlayerDealBanner .NewPlayerDealBannerHead .NewPlayerDealBannerTitle .svg-inline--fa path:only-of-type,
+ ... (87 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L122-L176` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L1010) · [Before (L122-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L122-L176)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationGroup {
-   background-color: rgba(57, 73, 128, .4);
-   border: .3rem solid #394980;
-   font-size: .8rem;
-   margin-bottom: .5rem;
-   overflow: hidden;
-   position: relative
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationGroup .CharCustomisationGroupLabel {
-   color: #ffb914;
-   font-size: 1.5rem;
-   font-weight: 800;
-   padding: .4rem .75rem
- }
- 
- ... (39 more removed lines; see GitHub link above)
+ .NewPlayerDealAdded {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L180-L200` → after: `L1014-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1014-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L1014-L1018) · [Before (L180-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L180-L200)

```diff
-   justify-content: center;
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
- ... (5 more removed lines; see GitHub link above)
+   gap: 1rem
+ }
+ 
+ .NewPlayerDealAdded .NewPlayerDealAddedHead {
+   align-items: center;
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L202-L207` → after: `L1020-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1020-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L1020-L1037) · [Before (L202-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L202-L207)

```diff
-   height: 2.5rem;
-   justify-content: center;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CharCustomisationSectionItems .CharCustomPartWrapper.EmoteCustomPartWrapper .EmoteCustomPartToggleContainer .EmoteCustomPartSlotBadge {
+   font-size: 1.5rem;
+   font-weight: 900;
+   gap: .5rem
+ }
+ 
+ .NewPlayerDealAdded .NewPlayerDealAddedHead svg {
+   color: #1dd06d
+ }
+ 
+ .NewPlayerDealAdded .NewPlayerDealAddedOk {
+   width: 12rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.NewPlayerDealGiftNoticePopup {
+   white-space: normal
+ }
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/297.css` (Changed code · before: `L367-L431` → after: `L1041-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92fR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-5dbe77bcac27685b555cc806b293f0c0e8a2a29bf71f4e9b8b5ecdaa34a5c92f) · [After (L1041-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/297.css#L1041-L1065) · [Before (L367-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/297.css#L367-L431)

```diff
-   gap: .5rem;
-   position: relative;
-   transition: transform .15s, border-color .15s, background-color .15s
- }
- 
- @media(hover:hover) {
-   .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard:hover {
-     transform: scale(1.05)
-   }
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard.pad-focused {
-   transform: scale(1.05)
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharacterPresetsGrid .CharacterPresetCard.CharacterPresetCardActive {
- ... (49 more removed lines; see GitHub link above)
+   gap: .8rem;
+   min-width: 18rem
+ }
+ 
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeRows {
+   grid-gap: .4rem 1.2rem;
+   align-items: center;
+   display: grid;
+   font-size: 1.2rem;
+   font-weight: 800;
+   gap: .4rem 1.2rem;
+   grid-template-columns: auto auto;
+   text-align: left
+ }
+ 
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeRows .PremiumCurrencyAmount {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/360.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/360.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3)

#### 1. `bundles/preprod.bloxd.io/chunks/css/360.css` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/360.css#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/360.css#L1)

```diff
- .AchievementCabinetView {
+ .BloxdInformation {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/360.css` (Changed code · before: `L5-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/360.css#L4) · [Before (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/360.css#L5-L7)

```diff
-   gap: .8rem;
-   min-height: 0;
-   position: relative
+   gap: 2rem
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/360.css` (Changed code · before: `L10` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/360.css#L7) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/360.css#L10)

```diff
- .AchievementCabinetView .AchievementCabinetPanes {
+ .BloxdInformation .BloxdInformationSectionList {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/360.css` (Changed code · before: `L12-L14` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/360.css#L9-L11) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/360.css#L12-L14)

```diff
-   flex: 1 1;
-   gap: 1.2rem;
-   min-height: 0
+   flex-wrap: wrap;
+   gap: .5rem;
+   width: 100%
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/360.css` (Changed code · before: `L17-L22` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/360.css#L14-L21) · [Before (L17-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/360.css#L17-L22)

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

#### 6. `bundles/preprod.bloxd.io/chunks/css/360.css` (Changed code · before: `L25-L27` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/360.css#L24-L28) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/360.css#L25-L27)

```diff
- .AchievementCabinetView .AchievementCabinetShelvesColumn {
-   flex: 1 1 auto;
-   min-width: 0
+ .BloxdInformation .BloxdInformationText {
+   border-top: 1px solid #a4a4a4;
+   color: #adadad;
+   font-size: 1rem;
+   padding-top: 1rem
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/360.css` (Changed code · before: `L30-L36` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/360.css#L31-L33) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/360.css#L30-L36)

```diff
- .AchievementCabinetView .AchievementCabinetShelves {
-   flex: 1 1;
-   overflow-anchor: none;
-   overflow-y: auto;
-   padding-right: .4rem;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
+ .BloxdInformation .BloxdInformationHeader {
+   font-size: 3rem;
+   padding-bottom: 1rem
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/360.css` (Changed code · before: `L39-L1152` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fff9814d835dff66075148354a1782c2c9f21e22ebfc7c3b23894fa7108eb8f3) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/360.css#L36) · [Before (L39-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/360.css#L39-L1152)

```diff
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
- }
- 
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar-track {
-   background-color: #1d2540
- }
- 
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
- }
- 
- .AchievementCabinetView .AchievementCabinetSheetSpace {
-   display: none
- ... (1098 more removed lines; see GitHub link above)
+ .BloxdInformation .PrivacyPolicyLink {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69)

#### 1. `bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css` (Changed code · before: `L4167` → after: `L4167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69R4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69) · [After (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css#L4167) · [Before (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css#L4167)

```diff
-   max-width: min(45rem, 100vw - 2*(min(32rem, 32vw) + 1rem));
+   max-width: min(45rem, var(--hud-viewport-width) - 2*(min(32rem, .32 * var(--hud-viewport-width)) + 1rem));
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css` (Changed code · before: `L4181` → after: `L4181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69R4181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69) · [After (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css#L4181) · [Before (L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css#L4181)

```diff
-   min-width: min(24rem, min(45rem, 100vw - 2*(min(32rem, 32vw) + 1rem)))
+   min-width: min(24rem, min(45rem, var(--hud-viewport-width) - 2*(min(32rem, .32 * var(--hud-viewport-width)) + 1rem)))
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css` (Changed code · before: `L4186` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69R4186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69) · [After (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css#L4186) · [Before (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css#L4186)

```diff
-     min-width: min(18rem, min(45rem, 100vw - 2*(min(32rem, 32vw) + 1rem)))
+     min-width: min(18rem, min(45rem, var(--hud-viewport-width) - 2*(min(32rem, .32 * var(--hud-viewport-width)) + 1rem)))
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css` (Changed code · before: `L4385` → after: `L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69R4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-25cf23ebfaa5303cfd26d315a6428835bbdc7e8c131f011678aa79cc6bedbf69) · [After (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css#L4385) · [Before (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/clientGame-greenville-greenvilleClient.css#L4385)

```diff
-     max-width: calc(100vw - 128px);
+     max-width: calc(var(--hud-viewport-width) - 128px);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589)

#### 1. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L2-L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L2) · [Before (L2-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L2-L3)

```diff
-   --h37-balance-room: calc(max(7.5rem, 2.6rem + 54px) + 4px);
-   --h37-popup-balance: calc(2rem + 96px)
+   --h37-balance-room: calc(max(7.5rem, 2.6rem + 54px) + 4px)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L25` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L24) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L25)

```diff
- html.HomeDesign-H37.HomeDesign-H35.HomeDesign-H33.HomeDesign-H31.HomeDesign-H29.HomeDesign-H28.HomeDesign-H27.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17 .HomeDesignBalance:n … [truncated]
+ html.HomeDesign-H37.HomeDesign-H35.HomeDesign-H33.HomeDesign-H31.HomeDesign-H29.HomeDesign-H28.HomeDesign-H27.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17 .HomeDesignBalance:n … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L32` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L31) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L32)

```diff
- html.HomeDesign-H37.HomeDesign-H35.HomeDesign-H33.HomeDesign-H31.HomeDesign-H29.HomeDesign-H28.HomeDesign-H27.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17:is(.H16NavOnLeft, .H … [truncated]
+ html.HomeDesign-H37.HomeDesign-H35.HomeDesign-H33.HomeDesign-H31.HomeDesign-H29.HomeDesign-H28.HomeDesign-H27.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17:is(.H16NavOnLeft, .H … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L110-L119` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L86) · [Before (L110-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L110-L119)

```diff
-   left: var(--h33-studio-side);
-   line-height: 44px;
-   position: absolute;
-   top: calc(var(--notchTop) + (var(--h22-x-row) - 44px)/2)
- }
- 
- @media(max-width:760px), (orientation:portrait) {
-   html.HomeDesign-H37.HomeDesign-H35.HomeDesign-H33.HomeDesign-H31.HomeDesign-H29.HomeDesign-H28.HomeDesign-H27.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17 .StudioLayout:has( … [truncated]
-     display: none
-   }
+   display: none
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L143` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L110-L111) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L143)

```diff
-   top: calc(max(var(--notchTop), env(safe-area-inset-top, 0px), 0px) + var(--h22-x-top))
+   top: calc(max(var(--notchTop), env(safe-area-inset-top, 0px), 0px) + var(--h22-x-top));
+   z-index: 17
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L197` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L237) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L197)

```diff
-   width: min(24rem, 80vw, 62vh)
+   width: min(24rem, 80vw, 56vh - var(--home-design-nav-bottom, 0px))
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L223` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L263) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L223)

```diff
-   max-height: 100%
+   max-height: calc(100% - var(--popupPadding)*2 - .7rem)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L248` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L431) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L248)

```diff
-   height: calc(100dvh - var(--home-design-nav-bottom, 0px) - var(--home-ad-anchor-clearance, 0px))
+   --home-design-menu-height: calc(100dvh - var(--home-design-nav-bottom, 0px) - var(--home-ad-anchor-clearance, 0px))
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L1091-L1093` → after: `L1715-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L1715-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L1715-L1720) · [Before (L1091-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L1091-L1093)

```diff
- html.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17.HomeDeviceTablet .TabbedMenuTabs {
-   align-self: flex-start;
-   height: calc(100% - max(var(--notchBottom), env(safe-area-inset-bottom, 0px), 0px))
+ html.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17.HomeDeviceTablet .TabbedMenuSide {
+   padding-bottom: max(var(--notchBottom), env(safe-area-inset-bottom, 0px), 0px)
+ }
+ 
+ html.HomeDesign-H26.HomeDesign-H25.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17.HomeDeviceTablet .TabbedMenuSide .TabbedMenuTabs {
+   padding-bottom: 1rem
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L1372` → after: `L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L1999) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L1372)

```diff
- html.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17 .TabbedMenu:not(.TabbedMenuTabsInBar) .CharCustomisation .CharCustomisationMain .CharCustomisationViewProfile {
+ html.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17 .CharCustomisationViewProfile {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L1447` → after: `L2073-L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L2073-L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L2073-L2080) · [Before (L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L1447)

```diff
-   max-height: calc(100vh - max(var(--notchTop), env(safe-area-inset-top, 0px), 0px) - var(--h22-x-row) - max(var(--notchBottom), env(safe-area-inset-bottom, 0px), 0px) - 16px)
+   max-height: calc(var(--home-design-menu-height) - var(--menuBarBottom) - var(--notchBottom) - 16px)
+ }
+ 
+ @supports(max-height:round(down, 1px, 1px)) {
+   html.HomeDesign-H24.HomeDesign-H23.HomeDesign-H22.HomeDesign-H21.HomeDesign-H20.HomeDesign-H19.HomeDesign-H18.HomeDesign-H17.HomeDesignNewMenus .MenuBarTabsDropdownMenu {
+     --menu-bar-tabs-whole-rows: round(down, calc(var(--home-design-menu-height) - var(--menuBarBottom) - var(--notchBottom) - 16px) - 22px, 44px);
+     max-height: calc(var(--menu-bar-tabs-whole-rows) + 22px)
+   }
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/homeDesign.css` (Changed code · before: `L2472` → after: `L3105-L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589R3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10e4ed9ab75354ec1cde2e5bed6769dfdfc4c6d039ec58f0931774d732c72589) · [After (L3105-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L3105-L3106) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/css/homeDesign.css#L2472)

```diff
-   height: calc(100dvh - var(--home-design-nav-bottom, 0px));
+   --home-design-menu-height: calc(100dvh - var(--home-design-nav-bottom, 0px));
+   height: var(--home-design-menu-height);
```
