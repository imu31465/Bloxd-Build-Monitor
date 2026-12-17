# Changed — Bundle Modifications Report (Part 002 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `2 / 106` (**363** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/195.css` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/195.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5)

#### 2. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L12-L15` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L9-L17) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L12-L15)

```diff
- .ShaderPackCategory .ShaderPackChoices .SegmentedToggleOption {
-   align-items: center;
-   display: flex;
-   flex: 1 1;
+ .ShaderPackInformation .BackButton {
+   font-size: 2rem;
+   padding-left: .3rem
+ }
+ 
+ .ShaderPackInformation .ShaderPackInformationBody {
+   container: shaderPackBody/inline-size;
+   align-self: center;
+   display: flex;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L17-L30` → after: `L19-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L19-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L19-L102) · [Before (L17-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L17-L30)

```diff
-   gap: .25em;
-   min-width: 0;
-   padding: .8em .4em
- }
- 
- .ShaderPackCategory .ShaderPackChoices .ShaderPackChoiceTitle {
-   font-size: 1.5rem;
-   font-weight: 700
- }
- 
- .ShaderPackCategory .ShaderPackChoices .ShaderPackChoiceSubtitle {
-   -webkit-box-orient: vertical;
-   -webkit-line-clamp: 2;
-   display: -webkit-box;
+   gap: .5rem;
+   max-width: max(115.5555555556vh, 50rem);
+   width: 100%
+ }
+ 
+ .ShaderPackInformation .ShaderPackInformationBody>.ShaderPackPreviews {
+   align-self: center
+ }
+ 
+ .ShaderPackInformation .ShaderPackInformationMessage {
+   align-items: center;
+   color: #adadad;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.2rem;
+   gap: 1rem;
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L32-L75` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L104-L113) · [Before (L32-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L32-L75)

```diff
-   max-width: 100%;
-   overflow: hidden;
-   overflow-wrap: anywhere
- }
- 
- @media(max-width:500px) {
-   .ShaderPackCategory .ShaderPackChoices .ShaderPackChoiceTitle {
-     font-size: 1.25rem
-   }
- 
-   .ShaderPackCategory .ShaderPackChoices .ShaderPackChoiceSubtitle {
-     -webkit-line-clamp: 3
-   }
- }
- 
- .ShaderPackCategory .ShaderPackListingLink {
- ... (28 more removed lines; see GitHub link above)
+   max-width: 16rem;
+   text-align: right
+ }
+ 
+ .ShaderPackInformation .ShaderPackInformationActions .ShaderPackUse .ShaderPackUseNote.Error {
+   color: #f39898
+ }
+ 
+ .ShaderPackInformation .ShaderPackSectionTitle {
+   font-size: 1.4rem;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L79` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L117) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L79)

```diff
- .ShaderPackCategory .ShaderPackSummary {
+ .ShaderPackInformation .ShaderPackFacts {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L85-L110` → after: `L123-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L123-L125) · [Before (L85-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L85-L110)

```diff
- .ShaderPackCategory .ShaderPackSummary.KeptAside>* {
-   opacity: .45
- }
- 
- .ShaderPackCategory .ShaderPackSummary .ShaderPackSummaryHeader {
-   align-items: center;
-   display: flex;
-   gap: 1rem;
-   justify-content: space-between
- }
- 
- .ShaderPackCategory .ShaderPackSummary .ShaderPackName {
-   font-size: 1.4rem;
-   font-weight: 700;
-   overflow-wrap: anywhere
- }
- ... (10 more removed lines; see GitHub link above)
+ .ShaderPackInformation .ShaderPackFacts .ShaderPackDescription {
+   font-size: 1.15rem;
+   margin: 0;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L115-L116` → after: `L130-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L130-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L130-L264) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L115-L116)

```diff
- .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus {
-   align-items: center;
+ .ShaderPackInformation .ShaderPackFacts>.ShaderPackInformationActions {
+   align-self: flex-end
+ }
+ 
+ @container shaderPackBody (max-width: 40rem) {
+   .ShaderPackInformation .ShaderPackFacts>.ShaderPackInformationActions {
+     align-self: center
+   }
+ }
+ 
+ .ShaderPackInformation .ShaderPackFacts:has(.ProfilePreview)>.ShaderPackInformationActions {
+   margin-bottom: .4166666667rem
+ }
+ 
+ .ShaderPackInformation .ShaderPackFacts .ShaderPackFeatureList {
+   align-items: center;
+ ... (119 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L122-L131` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L270) · [Before (L122-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L122-L131)

```diff
- .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.Ready {
-   color: #1dd06d
- }
- 
- .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.Failed {
-   color: #f39898
- }
- 
- .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.NotEveryBrowser,
- .ShaderPackCategory .ShaderPackSummary .ShaderPackStatus.OffInStrict {
+ .ShaderPackOwnerPanel .ShaderPackOwnerNotice.Warning {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L135-L137` → after: `L274-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L274-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L274-L472) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L135-L137)

```diff
- .ShaderPackHelpLink {
-   color: #ffb914;
-   text-decoration: underline
+ .ShaderPackOwnerPanel .ShaderPackOwnerNotice .ShaderPackOwnerNoticeDetail {
+   color: #d2d2d2;
+   font-size: .95rem;
+   margin: .3rem 0 0;
+   overflow-wrap: anywhere;
+   white-space: pre-wrap
+ }
+ 
+ .ShaderPackOwnerPanel .ShaderPackOwnerError {
+   color: #f39898;
+   font-size: 1.05rem
+ }
+ 
+ .ShaderPackOwnerPanel .ShaderPackOwnerActions {
+   align-items: center;
+   display: flex;
+ ... (183 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L239-L241` → after: `L574-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L574-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L574-L605) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L239-L241)

```diff
- .ShaderPackDropZone {
-   border: 1px solid #ffb914;
-   box-sizing: border-box;
+ .ShaderPackViewPicker {
+   display: flex;
+   gap: .4rem;
+   min-width: 0;
+   overflow-x: auto
+ }
+ 
+ .ShaderPackViewPicker .ShaderPackViewOption {
+   aspect-ratio: 16/9;
+   background-color: #394980;
+   border: .15rem solid transparent;
+   color: inherit;
+   cursor: pointer;
+   flex-shrink: 0;
+   font: inherit;
+   padding: 0;
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L243-L311` → after: `L607-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L607-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/195.css#L607-L612) · [Before (L243-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/195.css#L243-L311)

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
- ... (53 more removed lines; see GitHub link above)
+   position: absolute
+ }
+ 
+ .ShaderPackViewPicker .ShaderPackViewOption.Selected {
+   border-color: #ffb914
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/258.css` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/css/258.css` (390 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82)

#### 1. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L31-L49` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L50-L51) · [Before (L31-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L31-L49)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList {
-   align-items: stretch;
-   background-color: #1d2540;
-   box-sizing: border-box;
-   display: flex;
-   font-size: 1.6rem;
-   gap: 1rem;
-   height: calc(4rem + var(--notchTop));
-   justify-content: space-between;
-   padding-left: var(--notchLeft);
-   padding-right: var(--notchRight);
-   padding-top: var(--notchTop);
-   width: 100%
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer {
- ... (3 more removed lines; see GitHub link above)
+ .EverythingMenuContainer .EverythingMenu.EverythingMenuWithBar {
+   --menuBarBottom: calc(max(var(--notchTop), 0.6rem, 10px) + 4.6rem + 1px)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L52-L53` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L54-L57) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L52-L53)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer.EverythingMenuTabListButtonContainerEnd {
-   justify-content: flex-end
+ @media(max-width:600px) {
+   .EverythingMenuContainer .EverythingMenu.EverythingMenuWithBar {
+     --menuBarBottom: calc(max(var(--notchTop), 0.6rem, 10px) + max(4rem, 48px) + 0.6rem + 1px)
+   }
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L56-L58` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L60-L62) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L56-L58)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
-   background-color: rgba(233, 70, 70, .5);
-   width: 13rem
+ .EverythingMenuContainer .EverythingMenu {
+   --menuCornerTop: max(var(--notchTop), 0.6rem, 10px);
+   --menuCornerBottom: calc(max(var(--notchTop), 0.6rem, 10px) + 4rem)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L61-L63` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L65-L67) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L61-L63)

```diff
- @media(pointer:coarse) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
-     padding-inline: max(0px, 10px - var(--notchLeft))
+ @media(max-width:600px) {
+   .EverythingMenuContainer .EverythingMenu {
+     --menuCornerBottom: calc(max(var(--notchTop), 0.6rem, 10px) + max(4rem, 48px))
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L67` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L71) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L67)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet {
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L69` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L73-L76) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L69)

```diff
-   cursor: pointer;
+   background-color: #1d2540;
+   border-bottom: 1px solid #101010;
+   box-sizing: border-box;
+   color: #fff;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L71-L81` → after: `L78-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L78-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L78-L85) · [Before (L71-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L71-L81)

```diff
-   padding: 0 1rem
- }
- 
- @media(hover:hover) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:hover {
-     background-color: #394980
-   }
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet.pad-focused {
-   background-color: #394980
+   gap: 1rem;
+   height: var(--menuBarBottom);
+   left: 0;
+   padding: max(var(--notchTop), .6rem, 10px) calc(var(--notchRight) + max(1rem, 14px)) .6rem calc(var(--notchLeft) + max(1rem, 14px));
+   position: absolute;
+   right: 0;
+   top: 0;
+   z-index: 3
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L84-L87` → after: `L88-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L88-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L88-L93) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L84-L87)

```diff
- @media(hover:none) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:active {
-     background-color: #394980
-   }
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart,
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart .EverythingMenuBarPage {
+   align-items: center;
+   display: flex;
+   flex: 1 1;
+   gap: 1rem
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L90-L92` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L96-L99) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L90-L92)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet[data-pressing] {
-   background-color: #3c4b68;
-   transition: none
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart .EverythingMenuBarPage {
+   contain: inline-size;
+   min-width: 0;
+   width: 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L95-L98` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L102-L103) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L95-L98)

```diff
- @media(pointer:coarse) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuWallet:first-child {
-     padding-left: max(1rem, 18px - var(--notchLeft))
-   }
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart .EverythingMenuBarPage:empty {
+   display: none
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L101-L102` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L106-L111) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L101-L102)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .PlayWithFriendsButton {
-   min-height: 0
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarTabs,
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .MenuPageTabs {
+   align-self: stretch;
+   flex: 0 1 auto;
+   margin-bottom: -.6rem;
+   min-width: 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L105-L109` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L114-L115) · [Before (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L105-L109)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .NewButton:not(.ExitButtonFace) {
-   align-items: stretch;
-   display: flex;
-   font-size: 1.6rem;
-   justify-content: center
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarTabs {
+   display: flex
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L112-L113` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L118-L119) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L112-L113)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .NewButton:not(.ExitButtonFace) .ButtonBody {
-   padding: .4rem
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarTabs:empty {
+   display: none
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L116-L117` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L122) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L116-L117)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner {
-   align-items: stretch;
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarControls {
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L119` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L124) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L119)

```diff
-   font-size: 1.3rem;
+   flex: 1 1;
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L121-L143` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L126-L128) · [Before (L121-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L121-L143)

```diff
-   min-width: 0;
-   overflow-x: auto;
-   scrollbar-width: none
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab {
-   align-items: center;
-   border-bottom: .2rem solid #d2d2d2;
-   cursor: pointer;
-   display: flex;
-   flex-shrink: 0;
-   gap: .4rem;
-   justify-content: center;
-   min-width: 6rem;
-   padding: 0 .5rem;
-   white-space: nowrap
- ... (7 more removed lines; see GitHub link above)
+   justify-content: flex-end;
+   margin-left: auto;
+   min-width: max-content
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L146-L148` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L131-L132) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L146-L148)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.pad-focused {
-   background-color: #394980;
-   border-bottom-color: #b3820e
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarTabs:empty+.EverythingMenuBarControls {
+   flex-grow: 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L151-L154` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L135-L137) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L151-L154)

```diff
- @media(hover:none) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab:active {
-     background-color: #394980;
-     border-bottom-color: #b3820e
+ @media(max-width:600px) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart {
+     display: contents
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L158-L183` → after: `L141-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L141-L148) · [Before (L158-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L158-L183)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabActive {
-   background-color: #3c4b68;
-   border-bottom-color: #ffb914;
-   color: #ffb914
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab[data-pressing] {
-   background-color: #2d384e;
-   border-bottom-color: #ffb914;
-   color: #ffb914;
-   transition: none
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab .EverythingMenuTabKey {
-   font-size: .7em;
-   margin-bottom: 0
- ... (10 more removed lines; see GitHub link above)
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarCornerOnly {
+   background: none;
+   border-bottom: none;
+   height: auto;
+   left: auto;
+   padding-bottom: 0;
+   padding-left: 0;
+   pointer-events: none
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L186-L205` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L151-L153) · [Before (L186-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L186-L205)

```diff
- @supports(-webkit-mask-clip:text) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText {
-     -webkit-mask-clip: text;
-     -webkit-mask-image: linear-gradient(#000, #000);
-     min-width: min-content;
-     overflow: hidden;
-     position: relative
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText:before {
-     animation: rainbowShimmer 6s linear infinite;
-     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/22.22222% 100%;
-     bottom: 0;
-     content: "";
-     left: -800%;
-     pointer-events: none;
- ... (4 more removed lines; see GitHub link above)
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarCornerOnly .EverythingMenuBarStart,
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarCornerOnly .EverythingMenuBarTabs {
+   display: none
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L208-L214` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L156-L157) · [Before (L208-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L208-L214)

```diff
- @supports not (-webkit-mask-clip:text) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabCosmeticShopText {
-     animation: rainbowShimmerPosition 1.5s linear infinite;
-     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/200% 100%;
-     background-clip: text;
-     -webkit-background-clip: text
-   }
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarCornerOnly .EverythingMenuBarControls {
+   pointer-events: auto
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L217-L218` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L160) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L217-L218)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .EverythingMenuTabStoreDot {
-   background-color: #e94646;
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuDiscordExit {
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L220-L225` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L162-L164) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L220-L225)

```diff
-   height: .7rem;
-   width: .7rem
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner .EverythingMenuTab.EverythingMenuTabCosmeticShop .NewBadge {
-   flex-shrink: 0
+   font-size: 1.6rem;
+   height: 4rem;
+   width: 13rem
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L228-L241` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L167-L169) · [Before (L228-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L228-L241)

```diff
- @media(max-width:600px), (orientation:portrait)and (max-width:1200px) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList {
-     column-gap: .4rem;
-     flex-wrap: wrap;
-     height: auto;
-     row-gap: 0
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer {
-     gap: .4rem;
-     height: max(4rem, 48px)
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer .EverythingMenuBackButton {
+ @media(max-width:600px) {
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuDiscordExit {
+     height: max(4rem, 48px);
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L246-L273` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L174-L175) · [Before (L246-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L246-L273)

```diff
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer.EverythingMenuTabListButtonContainerStart:has(>.PlayWithFriendsButton) {
-     display: contents
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListButtonContainer.EverythingMenuTabListButtonContainerStart:has(>.PlayWithFriendsButton) .PlayWithFriendsButton {
-     height: 4rem;
-     order: 2
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList:has(.PlayWithFriendsButton) .EverythingMenuTabListInner {
-     flex-basis: calc(100% - 44px - 0.4rem)
-   }
- 
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuTabList .EverythingMenuTabListInner {
-     flex: 1 0 100%;
-     gap: .3rem;
- ... (12 more removed lines; see GitHub link above)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuDiscordExit .ButtonBody {
+     white-space: normal
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L299` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L201) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L299)

```diff
-   font-size: 2.4rem;
+   font-size: 2.9rem;
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L341` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L232) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L341)

```diff
-   width: 100vw
+   width: 100%
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L350` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L242) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L350)

```diff
-   height: min(15vh, 250px);
+   height: calc(min(15vh, 250px) + var(--notchBottom));
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L356-L362` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L249-L251) · [Before (L356-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L356-L362)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv.EverythingMenuBannerDivShop {
-   background-color: rgba(34, 44, 77, var(--everythingMenuBodyBackgroundOpacity));
-   justify-content: flex-end
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv.EverythingMenuBannerDivShop .AdBannerContainer {
-   margin-right: max(0px, min(max(.5rem, var(--notchRight)), 100% - var(--ad-slot-width, 100%)*var(--ad-banner-scale, 1)))
+ .EverythingMenuContainer .EverythingMenu.EverythingMenuWithAd .EverythingMenuBody {
+   --notchBottom: 0px;
+   --hud-inset-bottom: var(--hud-safe-bottom, 0px)
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L369` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L258) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L369)

```diff
- .Menu .MenuSideBar .LegacyMenuSideBarBody {
+ .SettingsMenu {
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L373-L406` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L263-L265) · [Before (L373-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L373-L406)

```diff
-   flex-grow: 1;
-   gap: 1rem
- }
- 
- .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarSection {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
- }
- 
- .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarSection .MenuSideBarSectionTitle {
-   color: #949494;
-   font-size: .85em;
-   font-weight: 800;
-   padding: 0 1rem;
-   text-transform: uppercase
- ... (18 more removed lines; see GitHub link above)
+   min-height: 0;
+   overflow-y: auto;
+   padding: 2rem 2rem calc(2rem + var(--menuFootClear, 0px))
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L409-L412` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L268-L270) · [Before (L409-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L409-L412)

```diff
- @media(hover:hover) {
-   .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarBodyTab:hover {
-     background-color: #3c4b68;
-     border-right: .3rem solid #b3820e
+ @media(max-height:500px), (max-width:700px), (orientation:portrait) {
+   .SettingsMenu {
+     padding: 1rem 1rem calc(1rem + var(--menuFootClear, 0px))
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L416-L418` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L274-L276) · [Before (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L416-L418)

```diff
- .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarBodyTab.pad-focused {
-   background-color: #3c4b68;
-   border-right: .3rem solid #b3820e
+ .SettingsMenu {
+   padding-top: calc(var(--tabbedMenuCornerClear) + 2rem);
+   scroll-padding-top: var(--tabbedMenuCornerClear)
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L421-L424` → after: `L279-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L279-L281) · [Before (L421-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L421-L424)

```diff
- @media(hover:none) {
-   .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarBodyTab:active {
-     background-color: #3c4b68;
-     border-right: .3rem solid #b3820e
+ @media(max-height:500px), (max-width:700px), (orientation:portrait) {
+   .SettingsMenu {
+     padding-top: calc(var(--tabbedMenuCornerClear) + 1rem)
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L428-L445` → after: `L285-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L285-L287) · [Before (L428-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L428-L445)

```diff
- .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarBodyTab:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: -2px
- }
- 
- .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarBodyTab.ActiveMenuSideBarBodyTab {
-   background-color: rgba(255, 185, 20, .15);
-   border-right: .3rem solid #ffb914;
-   color: #ffb914
- }
- 
- .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarBodyTab .MenuSideBarBodyTabIcon .svg-inline--fa {
-   font-size: .95em;
-   opacity: .5
- }
- 
- ... (2 more removed lines; see GitHub link above)
+ .SettingsMenu .SettingsMenuRight {
+   align-self: center;
+   width: min(100%, 48rem)
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L448-L451` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L290-L293) · [Before (L448-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L448-L451)

```diff
- .Menu .MenuSideBar .LegacyMenuSideBarBody .MenuSideBarBodyTab.MenuSideBarLink .MenuSideBarLinkArrow {
-   color: #d2d2d2;
-   font-size: .8em;
-   margin-left: auto
+ @media(max-height:500px) {
+   .SettingsMenu .SettingsMenuRight {
+     width: min(100%, 70rem)
+   }
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L454-L457` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L296-L298) · [Before (L454-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L454-L457)

```diff
- .PlayWithFriendsButton.PlayWithFriendsButtonIconOnly {
-   justify-content: center;
-   padding-inline: 0;
-   width: 44px
+ .SettingsMenu .SettingsMenuRight {
+   font-size: 1.25rem;
+   position: relative
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L460-L461` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L301-L302) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L460-L461)

```diff
- .LegacySettingsMenu {
-   color: #fff;
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner {
+   box-sizing: border-box;
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L463-L468` → after: `L304-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L304-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L304-L307) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L463-L468)

```diff
-   flex: 1 0 1rem;
-   overflow: hidden;
-   pointer-events: all;
-   position: relative;
-   width: 100%;
-   z-index: 2
+   flex-direction: column;
+   flex-grow: 1;
+   gap: .5rem;
+   width: 100%
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L471-L490` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L310) · [Before (L471-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L471-L490)

```diff
- .LegacySettingsMenu .SettingsMenuRight {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.25rem;
-   overflow-y: scroll
- }
- 
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   gap: .5rem;
-   max-width: 60rem;
-   padding: 2rem;
- ... (4 more removed lines; see GitHub link above)
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox {
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L518-L519` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L338-L339) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L518-L519)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxFeatured,
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxWarning {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxFeatured,
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxWarning {
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L523` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L343) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L523)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxDisabled {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox.SettingBoxDisabled {
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L528` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L348) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L528)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup {
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L534` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L354) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L534)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox {
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L538` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L358) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L538)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:first-of-type {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:first-of-type {
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L542` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L362) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L542)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:last-of-type {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:last-of-type {
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L546` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L366) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L546)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:only-of-type {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:only-of-type {
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L550` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L370) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L550)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:last-of-type) {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:last-of-type) {
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L554` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L374) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L554)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:first-of-type) {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:first-of-type) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L558-L559` → after: `L378-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L378-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L378-L383) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L558-L559)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .VerticalChunkLoadSlider .rangeslider {
-   width: 35%
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox+.SettingBox:not(.SettingBoxWarning):not(.SettingsBoxWarning) {
+   border-top: 1px solid hsla(0, 0%, 96%, .1)
+ }
+ 
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsSliderDiv .rangeslider {
+   margin: 1.25rem 0 .75rem
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L562` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L386) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L562)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsBoxWarning {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsBoxWarning {
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L571` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L395-L396) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L571)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightFooter {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightFooter {
+   background-color: #2e3a66;
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L577-L581` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L403-L405) · [Before (L577-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L577-L581)

```diff
-   width: 100%
- }
- 
- .LegacySettingsMenu .CheckboxContainer .CheckboxInputAndText .CheckboxClickableLabel {
-   display: block
+   position: sticky;
+   width: 100%;
+   z-index: 3
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L584-L585` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L408-L409) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L584-L585)

```diff
- .LegacySettingsMenu .AlternativeDomainsTitle {
-   font-size: 1.4rem
+ .SettingBoxWithButton {
+   gap: .5rem 1rem
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L588-L592` → after: `L412-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L412-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L412-L417) · [Before (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L588-L592)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn {
-   overflow: hidden;
-   padding-bottom: 0;
-   padding-top: 0;
-   position: relative
+ .SegmentedSettingRow,
+ .SettingBoxWithButton {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   justify-content: space-between
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L595-L601` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L420-L421) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L595-L601)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll {
-   flex: 1 1;
-   gap: 0;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scroll-padding-block: 2rem
+ .SegmentedSettingRow {
+   gap: .75rem
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L604-L607` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L424-L426) · [Before (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L604-L607)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:after,
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:before {
-   content: "";
-   flex: 0 0 4rem
+ .CheckboxContainer {
+   color: #fff;
+   cursor: pointer
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L610-L615` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L429-L431) · [Before (L610-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L610-L615)

```diff
- @media(pointer:fine) {
- 
-   .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:after,
-   .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll:before {
-     flex-shrink: 1
-   }
+ .CheckboxContainer .CheckboxInputAndText {
+   align-items: center;
+   display: flex
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L618-L619` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L434-L435) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L618-L619)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll>.LegacyMenuSideBarBody {
-   flex-shrink: 0
+ .CheckboxContainer .CheckboxInputAndText .CheckboxClickableLabel {
+   display: flex
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L622-L624` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L438-L441) · [Before (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L622-L624)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll.MenuSidebarScrollMoreAbove {
-   mask-image: linear-gradient(180deg, transparent 0, #000 2rem, #000 100%, transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 2rem, #000 100%, transparent)
+ .CheckboxContainer .CheckboxInputAndText .CheckboxText {
+   font-size: 1.25rem;
+   margin-left: 1rem;
+   text-align: left
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L627-L629` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L444-L445) · [Before (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L627-L629)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll.MenuSidebarScrollMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent)
+ .SettingsTextInputCircleInfo {
+   margin-left: .7rem
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L632-L634` → after: `L448-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L448-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L448-L453) · [Before (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L632-L634)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarScroll.MenuSidebarScrollMoreAbove.MenuSidebarScrollMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 2rem, #000 calc(100% - 2rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 2rem, #000 calc(100% - 2rem), transparent)
+ .SettingsTextInput {
+   font-size: 1.1rem;
+   margin-top: 1rem;
+   padding: .8rem;
+   text-align: start;
+   width: 25rem
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L637-L647` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L456-L457) · [Before (L637-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L637-L647)

```diff
- .Menu .MenuSideBar.MenuSidebarScrollColumn .MenuSidebarMoreBelowCue {
-   bottom: 0;
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1.2rem;
-   justify-content: center;
-   left: calc(var(--notchLeft) + 1rem);
-   line-height: 1;
-   pointer-events: none;
-   position: absolute;
-   width: 1.4rem
+ .SliderText {
+   color: #fff
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L650-L653` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L460-L461) · [Before (L650-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L650-L653)

```diff
- .DeveloperToolsCategory {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .SettingsSlider {
+   margin: auto
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L656` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L464) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L656)

```diff
- .DeveloperToolsCategory .ButtonBody {
+ .SliderHeader {
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L659-L661` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L467-L469) · [Before (L659-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L659-L661)

```diff
-   font-size: 1.2rem;
-   justify-content: center;
-   padding: .5rem 1rem
+   gap: .75rem;
+   justify-content: space-between;
+   min-height: 2rem
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L664-L667` → after: `L472-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L472-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L472-L475) · [Before (L664-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L664-L667)

```diff
- .DeveloperToolsCategory .SettingBox {
-   display: flex;
-   flex-direction: column;
-   gap: .75rem
+ @media(pointer:coarse) {
+   .SliderHeader {
+     min-height: 44px
+   }
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L670-L671` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L478-L479) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L670-L671)

```diff
- .DeveloperToolsCategory .SettingBox .SliderDiv {
-   width: 100%
+ .SliderHeader .SliderText {
+   min-width: 0
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L674-L675` → after: `L482-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L482-L484) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L674-L675)

```diff
- .DeveloperToolsCategory .WarningBorder {
-   border: 1px solid #ffb914
+ .SliderHeader .SecondaryButton {
+   flex-shrink: 0;
+   font-size: 1rem
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L678-L683` → after: `L487-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L487-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L487-L492) · [Before (L678-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L678-L683)

```diff
- .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   flex-wrap: wrap;
-   gap: 0 1rem
+ @media(pointer:coarse) {
+   .SliderHeader .SecondaryButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L686-L688` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L495-L496) · [Before (L686-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L686-L688)

```diff
- .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings .SettingLabel {
-   font-size: 1.2rem;
-   width: 100%
+ .SliderDiv {
+   margin: auto
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L691-L693` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L499-L500) · [Before (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L691-L693)

```diff
- .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings input {
-   box-shadow: none;
-   width: 10rem
+ .SliderCapped .rangeslider {
+   background-image: linear-gradient(to right, transparent calc(16px + (100% - 32px)*var(--slider-selectable)), hsla(0, 0%, 51%, .5) calc(16px + (100% - 32px)*var(--slider-selectable)))
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L696-L698` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L503-L505) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L696-L698)

```diff
- .DeveloperToolsCategory .DeveloperToolsCategoryExportButtons {
-   display: flex;
-   gap: 1rem
+ .SettingNote {
+   color: #d2d2d2;
+   font-size: 1rem
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L701-L702` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L508-L509) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L701-L702)

```diff
- .DeveloperToolsCategory .DeveloperToolsCategoryExportButtons .NewButton {
-   flex-grow: 1
+ .CheckboxContainer .SettingNote {
+   margin-top: .4rem
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L705-L709` → after: `L512-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L512-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L512-L517) · [Before (L705-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L705-L709)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettings {
-   align-items: flex-start;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .rangeslider {
+   background: #171d33;
+   border-radius: 0;
+   margin: 20px 0;
+   position: relative;
+   touch-action: none
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L712-L714` → after: `L520-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L520-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L520-L524) · [Before (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L712-L714)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsTargets,
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsText {
-   color: #d2d2d2
+ .rangeslider,
+ .rangeslider .rangeslider__fill {
+   border-radius: 0;
+   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4);
+   display: block
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L717-L719` → after: `L527-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L527-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L527-L534) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L717-L719)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsTargets {
-   margin: 0;
-   padding-left: 1.25rem
+ .rangeslider .rangeslider__handle {
+   background: #f6f6f6;
+   border: 1px solid #101010;
+   border-radius: 0;
+   box-shadow: 0 1px 3px rgba(0, 0, 0, .4), 0 -1px 3px rgba(0, 0, 0, .4);
+   cursor: pointer;
+   display: inline-block;
+   position: absolute
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L722-L723` → after: `L537-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L537-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L537-L542) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L722-L723)

```diff
- .LegacySettingsMenu .SettingsMenuRight .SettingsMenuRightInner .DailyDropSettingFailed .SettingNote {
-   color: #f39898
+ @media(pointer:coarse) {
+   .rangeslider .rangeslider__handle:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L726-L727` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L545-L546) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L726-L727)

```diff
- .NotificationSettingLevelsInfo {
-   text-align: left
+ .rangeslider .rangeslider__handle .rangeslider__active {
+   opacity: 1
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L730-L754` → after: `L549-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L549-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L549-L560) · [Before (L730-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L730-L754)

```diff
- .Menu.LegacyCharCustomisation {
-   align-content: normal !important;
-   align-items: stretch !important;
-   align-self: auto !important;
-   aspect-ratio: auto !important;
-   box-sizing: border-box !important;
-   display: flex !important;
-   flex: 1 0 1rem !important;
-   flex-direction: row !important;
-   flex-wrap: nowrap !important;
-   height: auto !important;
-   margin: 0 !important;
-   max-height: none !important;
-   max-width: none !important;
-   min-height: auto !important;
-   min-width: auto !important;
- ... (9 more removed lines; see GitHub link above)
+ .rangeslider .rangeslider__handle-tooltip {
+   background-color: #394980;
+   color: #fff;
+   display: inline-block;
+   font-size: 14px;
+   font-weight: 400;
+   height: 40px;
+   left: 50%;
+   position: absolute;
+   text-align: center;
+   transform: translate3d(-50%, 0, 0);
+   width: 40px
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L757-L759` → after: `L563-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L563-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L563-L566) · [Before (L757-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L757-L759)

```diff
- .LegacyCharCustomisation {
-   color: #fff;
-   font-size: 1.5rem
+ .rangeslider .rangeslider__handle-tooltip span {
+   display: inline-block;
+   line-height: 100%;
+   margin-top: 12px
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L762-L765` → after: `L569-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L569-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L569-L573) · [Before (L762-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L762-L765)

```diff
- .LegacyCharCustomisation .CharCustomisationResumeButton {
-   font-size: 1.5rem;
-   margin: .8rem;
-   padding: 1.1rem
+ .rangeslider .rangeslider__handle-tooltip:after {
+   content: " ";
+   height: 0;
+   position: absolute;
+   width: 0
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L768-L769` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L576-L577) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L768-L769)

```diff
- .EverythingMenuBody>.PadLobbyShortcuts {
-   padding: 1.5rem 1rem 0
+ .rangeslider-horizontal {
+   height: 12px
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L772-L780` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L580-L581) · [Before (L772-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L772-L780)

```diff
- .Store.LegacyStore {
-   align-items: normal;
-   box-sizing: border-box;
-   color: #fff;
-   contain: size;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   gap: var(--storeGap);
+ .rangeslider-horizontal .rangeslider__fill {
+   background-color: #2e80ee;
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L782-L790` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L583) · [Before (L782-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L782-L790)

```diff
-   max-width: 130rem;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding: var(--storePad) calc(var(--storePad)*1.5);
-   padding-left: max(var(--storePad)*1.5, var(--notchLeft));
-   padding-right: max(var(--storePad)*1.5, var(--notchRight));
-   position: relative;
-   width: 100%
+   top: 0
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L793-L797` → after: `L586-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L586-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L586-L590) · [Before (L793-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L793-L797)

```diff
- .Store.LegacyStore .StoreTopRow {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   gap: var(--storeGap)
+ .rangeslider-horizontal .rangeslider__handle {
+   height: 30px;
+   top: 50%;
+   transform: translate3d(-50%, -50%, 0);
+   width: 30px
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L800-L802` → after: `L593-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L593-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L593-L602) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L800-L802)

```diff
- .Store.LegacyStore .StoreTopRow .StoreRecipientStrip {
-   flex: 1 1;
-   min-width: 0
+ .rangeslider-horizontal .rangeslider__handle:after {
+   background-color: #d2d2d2;
+   box-shadow: inset 0 1px 3px rgba(0, 0, 0, .4), inset 0 -1px 3px rgba(0, 0, 0, .4);
+   content: " ";
+   height: 16px;
+   left: 50%;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   width: 16px
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L805-L807` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L605-L606) · [Before (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L805-L807)

```diff
- .Store.LegacyStore.StorePortrait .StoreTopRow {
-   flex-wrap: wrap;
-   justify-content: flex-end
+ .rangeslider-horizontal .rangeslider__handle-tooltip {
+   top: -55px
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L810-L811` → after: `L609-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L609-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L609-L615) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L810-L811)

```diff
- .Store.LegacyStore.StorePortrait .StoreTopRow .StoreRecipientStrip {
-   flex-basis: 100%
+ .rangeslider-horizontal .rangeslider__handle-tooltip:after {
+   border-left: 8px solid transparent;
+   border-right: 8px solid transparent;
+   border-top: 8px solid #394980;
+   bottom: -8px;
+   left: 50%;
+   transform: translate3d(-50%, 0, 0)
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L814-L816` → after: `L618-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L618-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L618-L622) · [Before (L814-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L814-L816)

```diff
- .Store.LegacyStore.StoreDailyDropOnly {
-   justify-content: center;
-   padding: var(--storePad)
+ .rangeslider-vertical {
+   background-color: transparent;
+   height: 150px;
+   margin: 20px auto;
+   max-width: 10px
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L819-L824` → after: `L625-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L625-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L625-L627) · [Before (L819-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L819-L824)

```diff
- .Store.LegacyStore.StoreDailyDropOnly .StoreDailyDropOnlyTile {
-   align-self: center;
-   display: flex;
-   flex-direction: column;
-   flex-shrink: 0;
-   width: min(26rem, 100%)
+ .rangeslider-vertical .rangeslider__fill,
+ .rangeslider-vertical .rangeslider__handle {
+   position: absolute
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L827-L831` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L630-L634) · [Before (L827-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L827-L831)

```diff
- .Store.LegacyStore.StoreDailyDropOnly .StoreAppUpdateLine {
-   align-self: center;
-   color: #d2d2d2;
-   margin-top: .8rem;
-   text-align: center
+ .rangeslider-vertical .rangeslider__fill {
+   background-color: #2e80ee;
+   bottom: 0;
+   box-shadow: none;
+   width: 100%
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L834-L836` → after: `L637-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L637-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L637-L641) · [Before (L834-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L834-L836)

```diff
- .Store.LegacyStore.StoreDetailView {
-   max-width: none;
-   padding: 0
+ .rangeslider-vertical .rangeslider__handle {
+   box-shadow: none;
+   height: 10px;
+   left: -10px;
+   width: 30px
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L839-L846` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L644-L647) · [Before (L839-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L839-L846)

```diff
- .CosmeticShopContainer.LegacyCosmeticShopContainer {
-   color: #fff;
-   display: flex;
-   flex: 1 0 1rem;
-   flex-direction: column;
-   height: 100%;
-   overflow: hidden;
-   width: 100%
+ .rangeslider-vertical .rangeslider__handle-tooltip {
+   left: -100%;
+   top: 50%;
+   transform: translate3d(-50%, -50%, 0)
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L849-L858` → after: `L650-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L650-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L650-L655) · [Before (L849-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L849-L858)

```diff
- .SocialMenu {
-   color: #fff;
-   display: flex;
-   flex: 1 0 1rem;
-   justify-content: center;
-   min-height: 0;
-   overflow-y: auto;
-   pointer-events: all;
-   width: 100%;
-   z-index: 2
+ .rangeslider-vertical .rangeslider__handle-tooltip:after {
+   border-bottom: 8px solid transparent;
+   border-left: 8px solid #394980;
+   border-top: 8px solid transparent;
+   left: 100%;
+   top: 12px
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L861-L869` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L658-L659) · [Before (L861-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L861-L869)

```diff
- .SocialMenu .SocialMenuInner {
-   align-items: stretch;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   max-width: 50rem;
-   padding: 2rem 2rem calc(2rem + var(--notchBottom)) 2rem;
-   width: 100%
+ .rangeslider-reverse.rangeslider-horizontal .rangeslider__fill {
+   right: 0
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L872-L873` → after: `L662-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L662-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L662-L664) · [Before (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L872-L873)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuColumn {
-   display: contents
+ .rangeslider-reverse.rangeslider-vertical .rangeslider__fill {
+   bottom: inherit;
+   top: 0
```

#### 98. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L876-L877` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L667-L668) · [Before (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L876-L877)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuParty {
-   order: -1
+ .rangeslider__labels {
+   position: relative
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L880-L885` → after: `L671-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L671-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L671-L679) · [Before (L880-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L880-L885)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuBox {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   padding: 1rem
+ .rangeslider-vertical .rangeslider__labels {
+   height: 100%;
+   left: 10px;
+   list-style-type: none;
+   margin: 0 0 0 24px;
+   padding: 0;
+   position: relative;
+   text-align: left;
+   width: 250px
```

#### 100. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L888-L890` → after: `L682-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L682-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L682-L684) · [Before (L888-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L888-L890)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuBox .SocialMenuEmpty {
-   color: #949494;
-   font-size: 1.2rem
+ .rangeslider-vertical .rangeslider__labels .rangeslider__label-item {
+   position: absolute;
+   transform: translate3d(0, -50%, 0)
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L893-L898` → after: `L687-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L687-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L687-L696) · [Before (L893-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L893-L898)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuBox .SocialMenuLoading {
-   align-items: center;
-   display: flex;
-   font-size: 2rem;
-   justify-content: center;
-   padding: 1rem
+ .rangeslider-vertical .rangeslider__labels .rangeslider__label-item:before {
+   background: #000;
+   content: "";
+   height: 2px;
+   left: -14px;
+   position: absolute;
+   top: 50%;
+   transform: translateY(-50%);
+   width: 10px;
+   z-index: -1
```

#### 102. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L901-L907` → after: `L699-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L699-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L699-L705) · [Before (L901-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L901-L907)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuSameNetwork .PlayerRows {
-   max-height: 12rem;
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding-right: .4rem;
-   scrollbar-color: #3c4b68 #2e3a66;
-   scrollbar-width: thin
+ .rangeslider__labels .rangeslider__label-item {
+   cursor: pointer;
+   display: inline-block;
+   font-size: 14px;
+   position: absolute;
+   top: 10px;
+   transform: translate3d(-50%, 0, 0)
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L910-L912` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L708-L710) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L910-L912)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuSameNetwork .PlayerRows::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .AlternativeDomainsTitle {
+   color: #f6f6f6;
+   margin-bottom: 1rem
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L915-L916` → after: `L713-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L713-L716) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L915-L916)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuSameNetwork .PlayerRows::-webkit-scrollbar-track {
-   background-color: #2e3a66
+ .AlternativeDomainsList {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L919-L922` → after: `L719-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L719-L722) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L919-L922)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuSameNetwork .PlayerRows::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
- }
+ @media(forced-colors:active) {
+   .rangeslider {
+     border: 1px solid CanvasText
+   }
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L924-L926` → after: `L724-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L724-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L724-L736) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L924-L926)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuHiddenLocationWarning {
-   align-items: stretch;
-   background-color: rgba(255, 185, 20, .4);
+   .rangeslider .rangeslider__fill {
+     background-color: Highlight;
+     forced-color-adjust: none
+   }
+ 
+   .rangeslider .rangeslider__handle {
+     background: ButtonText;
+     border-color: Canvas;
+     forced-color-adjust: none
+   }
+ }
+ 
+ .DeveloperToolsCategory {
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L928` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L738-L739) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L928)

```diff
-   max-width: 100%
+   flex-direction: column;
+   gap: .5rem
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L931` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L742) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L931)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuHiddenLocationWarning .SocialMenuHiddenLocationWarningIcon {
+ .DeveloperToolsCategory .ButtonBody {
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L939-L947` → after: `L750-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L750-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L750-L753) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L939-L947)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuHiddenLocationWarning .SocialMenuHiddenLocationWarningText {
-   min-width: 0;
-   padding: .3rem .5rem
- }
- 
- .SocialMenu .SocialMenuInner .SocialMenuParty:has(.PartyInformation) {
-   --boxBackground: #393a71;
-   --boxEdgeColour: #9b39d5;
-   --boxEdgeWidth: 0.2rem
+ .DeveloperToolsCategory .SettingBox {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
```

#### 110. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L950-L951` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L756-L757) · [Before (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L950-L951)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuParty:has(.PartyInformation) .SocialSectionTitle {
-   color: #cd9cea
+ .DeveloperToolsCategory .SettingBox .SliderDiv {
+   width: 100%
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L954` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L760) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L954)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite {
+ .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings {
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L957-L958` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L763-L765) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L957-L958)

```diff
-   gap: .8rem;
-   min-width: 0
+   flex-direction: row;
+   flex-wrap: wrap;
+   gap: .75rem 1rem
```

#### 113. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L961-L963` → after: `L768-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L768-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L768-L770) · [Before (L961-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L961-L963)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite .SocialMenuInviteIcon {
-   flex: 0 0 auto;
-   font-size: 1.6rem
+ .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings .SettingLabel {
+   font-size: 1.2rem;
+   width: 100%
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L966-L970` → after: `L773-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L773-L775) · [Before (L966-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L966-L970)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite .SocialMenuInviteText {
-   flex: 1 1 auto;
-   font-size: 1.2rem;
-   min-width: 0;
-   overflow-wrap: anywhere
+ .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings .TextInput {
+   flex: 1 1;
+   min-width: 0
```

#### 115. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L973-L976` → after: `L778-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L778-L780) · [Before (L973-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L973-L976)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite .SocialMenuInviteDecline,
- .SocialMenu .SocialMenuInner .SocialMenuInvites .SocialMenuInvite .SocialMenuInviteJoin {
-   flex: 0 0 auto;
-   font-size: 1.1rem
+ .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings input {
+   box-shadow: none;
+   width: 100%
```

#### 116. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L979-L980` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L783) · [Before (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L979-L980)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody {
-   align-items: center;
+ .DeveloperToolsCategory .DeveloperToolsCategoryExportButtons {
```

#### 117. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L982-L983` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L785-L786) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L982-L983)

```diff
-   font-size: 1.2rem;
-   position: relative
+   gap: 1rem;
+   width: 100%
```

#### 118. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L986-L999` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L789-L790) · [Before (L986-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L986-L999)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .75);
-   display: flex;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   opacity: 1;
-   position: absolute;
-   text-align: center;
-   top: 0;
-   transition: opacity .2s;
-   width: 100%;
-   z-index: 3
+ .DeveloperToolsCategory .DeveloperToolsCategoryExportButtons .NewButton {
+   flex-grow: 1
```

#### 119. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1002-L1004` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L793-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L793-L796) · [Before (L1002-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1002-L1004)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayEnter {
-   opacity: 0;
-   pointer-events: none
+ .AccountSettings {
+   color: #fff;
+   display: flex;
+   flex-direction: column
```

#### 120. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1007-L1008` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L799-L800) · [Before (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1007-L1008)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayLoading {
-   font-size: 2rem
+ .AccountSettings .AccountSettingsLockable {
+   display: contents
```

#### 121. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1011-L1013` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L803-L805) · [Before (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1011-L1013)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlaySuccess {
-   color: #1dd06d;
-   font-size: 2rem
+ .AccountSettings .AccountSettingsLockable.AccountSettingsLocked>* {
+   filter: brightness(.5);
+   pointer-events: none
```

#### 122. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1016-L1019` → after: `L808-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L808-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L808-L813) · [Before (L1016-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1016-L1019)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends,
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayError {
-   background-color: rgba(0, 0, 0, .92);
-   font-size: 1.05rem;
+ .AccountSettings .AccountSettingsInGameWarning {
+   --boxBackground: #ffb914;
+   align-items: center;
+   color: #000;
+   display: flex;
+   font-size: 1rem;
```

#### 123. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1021-L1022` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L815-L817) · [Before (L1021-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1021-L1022)

```diff
-   line-height: 1.15;
-   padding: 0 .5rem
+   justify-content: center;
+   padding: .5rem;
+   text-align: center
```

#### 124. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1025-L1026` → after: `L820-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L820-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L820-L823) · [Before (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1025-L1026)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayBecameFriends {
-   color: #1dd06d
+ .AccountSettings .AccountSettingsLabel {
+   font-size: 1.25rem;
+   font-weight: 600;
+   margin-bottom: 1rem
```

#### 125. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1029-L1030` → after: `L826-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L826-L827) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1029-L1030)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .AddFriendBodyOverlay.AddFriendBodyOverlayError {
-   color: #f39898
+ .AccountSettings .AccountSettingsInGameProfile .AccountSettingsLabel {
+   margin-bottom: 0
```

#### 126. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1033-L1034` → after: `L830-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L830-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L830-L832) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1033-L1034)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch {
-   align-items: stretch;
+ .AccountSettings .AccountSettingsInGameProfile .AccountSettingsNameLabel,
+ .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel {
+   align-items: center;
```

#### 127. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1036-L1037` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L834-L835) · [Before (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1036-L1037)

```diff
-   flex-grow: 1;
-   min-width: 0
+   gap: 1rem;
+   justify-content: space-between
```

#### 128. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1040-L1045` → after: `L838-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L838-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L838-L845) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1040-L1045)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput {
-   border-bottom-right-radius: 0;
-   border-top-right-radius: 0;
-   flex: 1 1 auto;
-   font-size: 1.2rem;
-   min-width: 0
+ .AccountSettings .AccountSettingsInGameProfile .AccountSettingsNameLabel .AccountSettingsViewProfile,
+ .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile {
+   align-items: center;
+   color: #ffb914;
+   display: inline-flex;
+   font-size: 1rem;
+   gap: .3em;
+   text-decoration: none
```

#### 129. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1049` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L849-L851) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1049)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput {
+ 
+   .AccountSettings .AccountSettingsInGameProfile .AccountSettingsNameLabel .AccountSettingsViewProfile,
+   .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile {
```

#### 130. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1056-L1063` → after: `L858-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L858-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L858-L863) · [Before (L1056-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1056-L1063)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput:has(+.NewButton) {
-   background-image: linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12)), linear-gradient(hsla(0, 0%, 96%, .12), hsla(0, 0%, 96%, .12));
-   background-position: left .15rem top 0, left .15rem bottom calc(.25em + .2rem), left 0 top .15rem, right 0 top .15rem;
-   background-repeat: no-repeat;
-   background-size: calc(100% - .15rem) .15rem, calc(100% - .15rem) .15rem, .15rem calc(100% - .25em - .5rem), 0 calc(100% - .25em - .5rem);
-   border-width: .2rem .2rem 0;
-   box-shadow: inset 0 -.2rem 0 0 var(--inputSlabEdge, #101010), inset 0 calc(-.25em + -.2rem) 0 0 #1d2540;
-   padding-bottom: calc(.25em + .2rem)
+ @media(hover:hover) {
+ 
+   .AccountSettings .AccountSettingsInGameProfile .AccountSettingsNameLabel .AccountSettingsViewProfile:hover,
+   .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile:hover {
+     color: #ffce5b
+   }
```

#### 131. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1066-L1068` → after: `L866-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L866-L868) · [Before (L1066-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1066-L1068)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput:has(+.NewButton):focus {
-   --inputSlabEdge: #ffb914;
-   box-shadow: inset -.2rem 0 0 0 #ffb914, inset 0 -.2rem 0 0 #ffb914, inset 0 calc(-.25em + -.2rem) 0 0 #1d2540
+ .AccountSettings .AccountSettingsInGameProfile .AccountSettingsNameLabel .AccountSettingsViewProfile.pad-focused,
+ .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile.pad-focused {
+   color: #ffce5b
```

#### 132. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1071-L1072` → after: `L871-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L871-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L871-L876) · [Before (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1071-L1072)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInput:has(+.NewButton) {
-   border-right-width: 0
+ @media(hover:none) {
+ 
+   .AccountSettings .AccountSettingsInGameProfile .AccountSettingsNameLabel .AccountSettingsViewProfile:active,
+   .AccountSettings .SetAccountNameDiv .AccountSettingsNameLabel .AccountSettingsViewProfile:active {
+     color: #ffce5b
+   }
```

#### 133. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1075-L1078` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L879-L880) · [Before (L1075-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1075-L1078)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInputButton {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
+ .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper,
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper {
```

#### 134. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1080-L1082` → after: `L882-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L882-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L882-L889) · [Before (L1080-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1080-L1082)

```diff
-   flex: 0 1 auto;
-   height: 2.4rem;
-   justify-content: center;
+   flex-wrap: wrap;
+   gap: .5rem 1rem
+ }
+ 
+ .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper .EnterAccNameInputRow,
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterAccNameInputRow {
+   display: flex;
+   flex: 1000 1 18rem;
```

#### 135. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1086-L1091` → after: `L893-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L893-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L893-L896) · [Before (L1086-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1086-L1091)

```diff
- @media(pointer:coarse) {
-   .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInputButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper input,
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper input {
+   border-bottom-right-radius: 0;
+   border-top-right-radius: 0
```

#### 136. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1094` → after: `L899-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L899-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L899-L900) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1094)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .AddFriendBody .PlayerSearch .PlayerSearchInputButton .ButtonBody {
+ .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper .ChooseRandomNameButton,
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .ChooseRandomNameButton {
```

#### 137. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1097-L1101` → after: `L905-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L905-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L905-L907) · [Before (L1097-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1097-L1101)

```diff
-   gap: .4rem;
-   overflow-x: hidden;
-   padding: 0 .8rem;
-   text-overflow: ellipsis;
-   white-space: nowrap
+   flex-shrink: 0;
+   font-size: 2rem;
+   justify-content: center
```

#### 138. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1104-L1105` → after: `L910-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L910-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L910-L917) · [Before (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1104-L1105)

```diff
- .SocialMenu .SocialMenuInner .SocialMenuAddFriend .CopyFriendLink {
-   margin-top: .5rem
+ .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper .EnterName,
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterName {
+   background-color: #394980;
+   box-sizing: border-box;
+   flex-grow: 1;
+   font-size: 2rem;
+   min-width: 0;
+   padding: .5rem
```

#### 139. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1108-L1125` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L920) · [Before (L1108-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1108-L1125)

```diff
- @media(min-width:600px)and (orientation:landscape) {
-   .SocialMenu .SocialMenuInner {
-     align-self: flex-start;
-     flex-direction: row;
-     gap: .8rem;
-     max-width: 70rem;
-     min-height: 100%;
-     padding: 1.2rem 1.2rem calc(1.2rem + var(--notchBottom)) 1.2rem
-   }
- 
-   .SocialMenu .SocialMenuInner .SocialMenuColumn {
-     align-items: stretch;
-     display: flex;
-     flex: 1 1;
-     flex-direction: column;
-     gap: .8rem;
- ... (2 more removed lines; see GitHub link above)
+ @media(orientation:portrait)and (max-width:450px) {
```

#### 140. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1127-L1128` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L922-L924) · [Before (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1127-L1128)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuBox {
-     padding: .8rem
+   .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper .EnterName,
+   .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterName {
+     font-size: 1.5rem
```

#### 141. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1131-L1136` → after: `L928-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L928-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L928-L934) · [Before (L1131-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1131-L1136)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuFriends,
-   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers,
-   .SocialMenu .SocialMenuInner .SocialMenuRequests {
-     flex: 1 1;
-     min-height: 8rem
-   }
+ .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper .EnterName.NoInput,
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterName.NoInput {
+   align-items: center;
+   background-color: rgba(0, 0, 0, .15);
+   display: flex;
+   justify-content: center
+ }
```

#### 142. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1138-L1143` → after: `L936-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L936-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L936-L940) · [Before (L1138-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1138-L1143)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuFriends.SocialMenuBoxEmpty,
-   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers.SocialMenuBoxEmpty,
-   .SocialMenu .SocialMenuInner .SocialMenuRequests.SocialMenuBoxEmpty {
-     flex: 0 0 auto;
-     min-height: 0
-   }
+ .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper .EnterName::placeholder,
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .EnterName::placeholder {
+   color: #d2d2d2;
+   opacity: 1
+ }
```

#### 143. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1145-L1149` → after: `L942-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L942-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L942-L949) · [Before (L1145-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1145-L1149)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuFriends.SocialMenuFriends,
-   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers.SocialMenuFriends,
-   .SocialMenu .SocialMenuInner .SocialMenuRequests.SocialMenuFriends {
-     min-height: 14rem
-   }
+ .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper .ChooseNameButton,
+ .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .ChooseNameButton {
+   align-items: center;
+   display: flex;
+   flex: 1 0 10rem;
+   font-size: 1.5rem;
+   justify-content: center
+ }
```

#### 144. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1151-L1161` → after: `L951-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L951-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L951-L958) · [Before (L1151-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1151-L1161)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuFriends .PlayerRows,
-   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers .PlayerRows,
-   .SocialMenu .SocialMenuInner .SocialMenuRequests .PlayerRows {
-     flex: 1 1;
-     min-height: 0;
-     overflow-x: hidden;
-     overflow-y: auto;
-     padding-right: .4rem;
-     scrollbar-color: #3c4b68 #2e3a66;
-     scrollbar-width: thin
-   }
+ .AccountSettings .AccountSettingsInGameProfile .ChooseAccNameError,
+ .AccountSettings .SetAccountNameDiv .ChooseAccNameError {
+   color: #f39898;
+   font-size: 1rem;
+   padding: .5rem;
+   text-shadow: 1px 1px 3px #000;
+   text-shadow: none
+ }
```

#### 145. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1163-L1168` → after: `L960-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L960-L962) · [Before (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1163-L1168)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuFriends .PlayerRows::-webkit-scrollbar,
-   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers .PlayerRows::-webkit-scrollbar,
-   .SocialMenu .SocialMenuInner .SocialMenuRequests .PlayerRows::-webkit-scrollbar {
-     height: 6px;
-     width: 6px
-   }
+ .AccountSettings .AccountSettingsSocialLinks .PlayerProfileSocialLinksList {
+   max-width: none
+ }
```

#### 146. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1170-L1174` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L964-L971) · [Before (L1170-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1170-L1174)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuFriends .PlayerRows::-webkit-scrollbar-track,
-   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers .PlayerRows::-webkit-scrollbar-track,
-   .SocialMenu .SocialMenuInner .SocialMenuRequests .PlayerRows::-webkit-scrollbar-track {
-     background-color: #2e3a66
-   }
+ .AccountSettings .AccountSettingsLoginDivider {
+   background-color: #a4a4a4;
+   height: .1rem;
+   margin-bottom: 1rem;
+   margin-left: 12.5%;
+   margin-top: 1rem;
+   width: 75%
+ }
```

#### 147. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1176-L1181` → after: `L973-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L973-L975) · [Before (L1176-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1176-L1181)

```diff
-   .SocialMenu .SocialMenuInner .SocialMenuFriends .PlayerRows::-webkit-scrollbar-thumb,
-   .SocialMenu .SocialMenuInner .SocialMenuRecentPlayers .PlayerRows::-webkit-scrollbar-thumb,
-   .SocialMenu .SocialMenuInner .SocialMenuRequests .PlayerRows::-webkit-scrollbar-thumb {
-     background-color: #3c4b68;
-     border-radius: 0
-   }
+ .AccountSettings .AccountSettingsSignedInButton {
+   font-size: 1.4rem
+ }
```

#### 148. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1183-L1186` → after: `L977-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L977-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L977-L982) · [Before (L1183-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1183-L1186)

```diff
-   .SocialMenu .SocialMenuInner.SocialMenuFriendsOwnColumn .SocialMenuRecentPlayers,
-   .SocialMenu .SocialMenuInner.SocialMenuFriendsOwnColumn .SocialMenuRequests {
-     flex: 0 0 auto
-   }
+ .AccountSettings .AccountSettingsSignedInButton .ButtonBody {
+   align-items: center;
+   display: flex;
+   justify-content: center;
+   padding: .5rem 0
+ }
```

#### 149. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1188-L1192` → after: `L984-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L984-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L984-L986) · [Before (L1188-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1188-L1192)

```diff
-   .SocialMenu .SocialMenuInner.SocialMenuFriendsOwnColumn .SocialMenuRecentPlayers .PlayerRows,
-   .SocialMenu .SocialMenuInner.SocialMenuFriendsOwnColumn .SocialMenuRequests .PlayerRows {
-     flex: 0 0 auto;
-     overflow: visible
-   }
+ .AccountSettings .AccountSettingsPaymentHistory .AccountSettingsPaymentHistoryError {
+   color: #f39898;
+   font-size: 1rem
```

#### 150. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1195-L1197` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L989) · [Before (L1195-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1195-L1197)

```diff
- .SeasonPassScreen {
-   align-items: center;
-   color: #fff;
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryList {
```

#### 151. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1201-L1206` → after: `L992-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L992-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L992-L997) · [Before (L1201-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1201-L1206)

```diff
-   justify-content: center;
-   min-height: 0;
-   pointer-events: all;
-   position: relative;
-   width: 100%;
-   z-index: 2
+   gap: .75rem;
+   list-style: none;
+   margin: 0;
+   max-height: 20rem;
+   overflow-y: auto;
+   padding: 0
```

#### 152. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1209` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1000) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1209)

```diff
- .SeasonPassScreen .SeasonPassScreenNotice {
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntry {
```

#### 153. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1214-L1218` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1003-L1004) · [Before (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1214-L1218)

```diff
-   flex-direction: column;
-   gap: 1rem;
-   max-width: 24rem;
-   padding: 1.5rem 2rem;
-   text-align: center
+   font-size: 1rem;
+   gap: .75rem
```

#### 154. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1221-L1222` → after: `L1007-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1007-L1008) · [Before (L1221-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1221-L1222)

```diff
- .SeasonPassScreen .SeasonPassScreenNotice .SeasonPassScreenMessage {
-   margin: 0
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntry .PaymentEntryIcon {
+   width: 2rem
```

#### 155. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1225-L1227` → after: `L1011-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1011-L1013) · [Before (L1225-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1225-L1227)

```diff
- .SeasonPassScreen .SeasonPassScreenMessage {
-   font-size: 1.1rem;
-   font-weight: 800
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntry .CosmeticPackGrantedIcon {
+   height: 2rem;
+   width: 2rem
```

#### 156. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1230-L1238` → after: `L1016-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1016-L1018) · [Before (L1230-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1230-L1238)

```diff
- .SeasonPassScreen .SeasonPassScreenLoaded {
-   background-color: #1d2540;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 0;
-   overflow-y: auto;
-   padding-bottom: var(--notchBottom, 0);
-   width: 100%
+ .AccountSettings .AccountSettingsPaymentHistory .PaymentHistoryEntryDate {
+   color: #d2d2d2;
+   font-size: .85rem
```

#### 157. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1241-L1242` → after: `L1021-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1021-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1021-L1029) · [Before (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1241-L1242)

```diff
- .SeasonPassScreen .SeasonPassScreenLoaded>* {
-   flex-shrink: 0
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsLabelHyperRank,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsLabelMemberCores,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsLabelHyperRank,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsLabelMemberCores {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem
```

#### 158. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1245-L1246` → after: `L1032-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1032-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1032-L1040) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1245-L1246)

```diff
- .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonGifting {
-   flex-grow: 1
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsLabelHyperRank .AccountSettingsHyperRankTimeLeft,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsLabelHyperRank .AccountSettingsMemberCoresFree,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsLabelMemberCores .AccountSettingsHyperRankTimeLeft,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsLabelMemberCores .AccountSettingsMemberCoresFree,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsLabelHyperRank .AccountSettingsHyperRankTimeLeft,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsLabelHyperRank .AccountSettingsMemberCoresFree,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsLabelMemberCores .AccountSettingsHyperRankTimeLeft,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsLabelMemberCores .AccountSettingsMemberCoresFree {
+   color: #d2d2d2
```

#### 159. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1249-L1250` → after: `L1043-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1043-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1043-L1047) · [Before (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1249-L1250)

```diff
- .SeasonPassScreen .SeasonPassScreenLoaded.SeasonPassScreenPlaceholder .SeasonPassHyperUpsell {
-   visibility: hidden
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankRetired,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankRetired {
+   color: #ffd572;
+   display: block;
+   margin-top: .5rem
```

#### 160. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1253-L1254` → after: `L1050-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1050-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1050-L1052) · [Before (L1253-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1253-L1254)

```diff
- .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonPassScreenNotice {
-   margin: 2rem auto
+ .AccountSettings .AccountSettingsHyperRank .SubscriptionManage,
+ .AccountSettings .AccountSettingsMemberCores .SubscriptionManage {
+   margin-top: 1rem
```

#### 161. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1257-L1258` → after: `L1055-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1055-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1055-L1064) · [Before (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1257-L1258)

```diff
- .SeasonPassScreen .SeasonPassScreenLoaded.SeasonPassScreenLoadedGifting {
-   background-color: transparent
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongContainer,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsMemberCoresActions,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankProlongContainer,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsMemberCoresActions {
+   align-items: stretch;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   margin-top: 1rem;
+   max-width: 100%
```

#### 162. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1261-L1262` → after: `L1067-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1067-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1067-L1075) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1261-L1262)

```diff
- .SeasonPassScreen .SeasonPassScreenActions {
-   display: none
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongContainer .AccountSettingsHyperRankProlong,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongContainer .AccountSettingsMemberCoresAction,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsMemberCoresActions .AccountSettingsHyperRankProlong,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsMemberCoresActions .AccountSettingsMemberCoresAction,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankProlongContainer .AccountSettingsHyperRankProlong,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankProlongContainer .AccountSettingsMemberCoresAction,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsMemberCoresActions .AccountSettingsHyperRankProlong,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsMemberCoresActions .AccountSettingsMemberCoresAction {
+   font-size: 1.5rem
```

#### 163. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1265-L1273` → after: `L1078-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1078-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1078-L1091) · [Before (L1265-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1265-L1273)

```diff
- @media(max-width:700px) {
-   .SeasonPassScreen .SeasonPassScreenActions {
-     background-color: #2e3a66;
-     border-top: 1px solid #101010;
-     display: flex;
-     flex-wrap: wrap;
-     gap: .6rem;
-     padding: .6rem 1rem
-   }
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongContainer .AccountSettingsHyperRankProlong .ButtonBody,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongContainer .AccountSettingsMemberCoresAction .ButtonBody,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsMemberCoresActions .AccountSettingsHyperRankProlong .ButtonBody,
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsMemberCoresActions .AccountSettingsMemberCoresAction .ButtonBody,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankProlongContainer .AccountSettingsHyperRankProlong .ButtonBody,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankProlongContainer .AccountSettingsMemberCoresAction .ButtonBody,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsMemberCoresActions .AccountSettingsHyperRankProlong .ButtonBody,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsMemberCoresActions .AccountSettingsMemberCoresAction .ButtonBody {
+   align-items: center;
+   display: flex;
+   justify-content: center;
+   text-align: center;
+   white-space: normal
+ }
```

#### 164. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1275-L1295` → after: `L1093-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1093-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1093-L1099) · [Before (L1275-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1275-L1295)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions:empty {
-     display: none
-   }
- 
-   .SeasonPassScreen .SeasonPassScreenActions>* {
-     flex: 1 1;
-     min-width: 0
-   }
- 
-   .SeasonPassScreen .SeasonPassScreenActions>.SeasonPassHyperUpsellWithTierGift {
-     flex-basis: 100%
-   }
- 
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassClaimAllButton,
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsellButton {
-     width: 100%
- ... (5 more removed lines; see GitHub link above)
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreSubscribe,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankSubscribe .StoreSubscribe {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
+ }
```

#### 165. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1297-L1300` → after: `L1101-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1101-L1106) · [Before (L1297-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1297-L1300)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftText,
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
-     display: none
-   }
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreCta .NewButton,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankSubscribe .StoreCta .NewButton {
+   font-size: 1.5rem;
+   font-weight: 800;
+   width: 100%
+ }
```

#### 166. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1302-L1308` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1108) · [Before (L1302-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1302-L1308)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell .SeasonPassHyperUpsellGift {
-     box-sizing: border-box;
-     font-size: 16px;
-     height: 34px;
-     padding: 0;
-     width: 34px
-   }
+ @media(pointer:coarse) {
```

#### 167. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1310` → after: `L1110-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1110-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1110-L1111) · [Before (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1310)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift {
+   .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreCta .NewButton,
+   .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankSubscribe .StoreCta .NewButton {
```

#### 168. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1312-L1318` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1113) · [Before (L1312-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1312-L1318)

```diff
-     font-size: 13px;
-     height: 34px;
-     padding: 0 8px
-   }
- 
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift {
-     flex-wrap: wrap
+     min-height: 44px
```

#### 169. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1321-L1323` → after: `L1117-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1117-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1117-L1121) · [Before (L1321-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1321-L1323)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellButtonWrapper {
-     flex-basis: 100%
-   }
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreSubscribeCta,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankSubscribe .StoreSubscribeCta {
+   margin-top: max(.6rem, 12px);
+   position: relative
+ }
```

#### 170. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1325-L1328` → after: `L1123-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1123-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1123-L1138) · [Before (L1325-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1325-L1328)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellGifts {
-     flex: 1 1 100%;
-     min-width: 0
-   }
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankSubscribe .StoreSubscribeSave,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankSubscribe .StoreSubscribeSave {
+   background-color: #1dd06d;
+   color: #171d33;
+   font-size: .8rem;
+   font-weight: 800;
+   padding: .1rem .6rem;
+   pointer-events: none;
+   position: absolute;
+   right: .5rem;
+   text-shadow: none;
+   top: 0;
+   transform: translateY(-55%);
+   white-space: nowrap;
+   z-index: 2
+ }
```

#### 171. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1330-L1336` → after: `L1140-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1140-L1144) · [Before (L1330-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1330-L1336)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellGift {
-     flex: 2 1;
-     font-size: 14px;
-     min-width: 0;
-     padding: 0 8px;
-     width: auto
-   }
+ .AccountSettings .AccountSettingsHyperRank .AccountSettingsHyperRankProlongError,
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsHyperRankProlongError {
+   color: #f39898;
+   margin-top: .5rem
+ }
```

#### 172. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1338-L1340` → after: `L1146-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1146-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1146-L1151) · [Before (L1338-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1338-L1340)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellGiftTextFull {
-     display: inline
-   }
+ .AccountSettings .AccountSettingsMemberCores .AccountSettingsMemberCoresList {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   margin-top: 1rem
+ }
```

#### 173. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1342-L1346` → after: `L1153-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1153-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1153-L1157) · [Before (L1342-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1342-L1346)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellTierGift {
-     flex: 1 1;
-     font-size: 12px;
-     min-width: 0
-   }
+ .AccountSettings .AccountSettingsDeleteAccount {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   margin-top: 17px
```

#### 174. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1349-L1352` → after: `L1160-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1160-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1160-L1166) · [Before (L1349-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1349-L1352)

```diff
- @media(max-width:700px)and (orientation:landscape) {
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellButtonWrapper {
-     flex-basis: auto
-   }
+ .AccountSettings .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountLink {
+   --textLinkColour: #f39898;
+   align-items: center;
+   display: inline-flex;
+   font-size: 1rem;
+   gap: .3em
+ }
```

#### 175. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1354-L1357` → after: `L1168-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1168-L1172) · [Before (L1354-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1354-L1357)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellGift,
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellGifts,
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift .SeasonPassHyperUpsellTierGift {
-     flex: 0 0 auto
+ @media(pointer:coarse) {
+   .AccountSettings .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountLink:before {
+     content: "";
+     inset: max(-1*17px, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2) max(-1*17px, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * 17px, min(0px, (100% - 44px)/2))));
+     position: absolute
```

#### 176. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1361-L1365` → after: `L1176-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1176-L1180) · [Before (L1361-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1361-L1365)

```diff
- @media(max-width:700px) {
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift>.SeasonPassHyperUpsellButton {
-     flex: 1 1;
-     min-width: 0
-   }
+ .AccountSettings .AccountSettingsDeleteAccount .AccountSettingsDeleteAccountLink .DeletingAccountLoader {
+   display: inline-flex;
+   height: 1.2em;
+   width: 1.2em
+ }
```

#### 177. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1367-L1372` → after: `L1182-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1182-L1186) · [Before (L1367-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1367-L1372)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell.SeasonPassHyperUpsellWithTierGift>.SeasonPassHyperUpsellButtonTierGift {
-     box-sizing: border-box;
-     font-size: 12px;
-     height: 34px;
-     padding: 0 10px
-   }
+ .AccountSettings .AccountSettingsDeleteAccount .DeleteAccountError {
+   color: #f39898;
+   font-size: 1rem;
+   padding-top: .75rem
+ }
```

#### 178. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1374-L1377` → after: `L1188-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1188-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1188-L1194) · [Before (L1374-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1374-L1377)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonWrapper {
-     flex: 1 1;
-     min-width: 0
-   }
+ .SubscriptionManage {
+   align-items: flex-start;
+   display: flex;
+   flex-direction: column;
+   font-size: max(1.4rem, 13px);
+   gap: .6rem
+ }
```

#### 179. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1379-L1381` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1196-L1197) · [Before (L1379-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1379-L1381)

```diff
-   .SeasonPassScreen .SeasonPassScreenActions .SeasonPassHyperUpsell .SeasonPassHyperUpsellButton .ButtonBody {
-     white-space: normal
-   }
+ .SubscriptionManage .SubscriptionManageStatus {
+   color: #fff
```

#### 180. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1384-L1387` → after: `L1200-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1200-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1200-L1202) · [Before (L1384-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1384-L1387)

```diff
- @media(max-width:700px)and (orientation:portrait) {
-   .SeasonPassScreen .SeasonPassScreenLoaded {
-     overflow-y: hidden
-   }
+ .SubscriptionManage .SubscriptionManageWarning {
+   color: #ffd572
+ }
```

#### 181. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1389-L1391` → after: `L1204-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1204-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1204-L1209) · [Before (L1389-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1389-L1391)

```diff
-   .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonPassTrack {
-     flex-shrink: 1
-   }
+ .SubscriptionManage .SubscriptionManageActions {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .6rem
+ }
```

#### 182. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1393-L1397` → after: `L1211-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1211-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1211-L1214) · [Before (L1393-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1393-L1397)

```diff
-   .SeasonPassScreen .SeasonPassScreenLoaded>.SeasonGifting {
-     flex: 1 1;
-     min-height: 0;
-     overflow-y: auto
-   }
+ .SubscriptionManage .SubscriptionManageActions .SubscriptionManageCancel {
+   align-items: center;
+   display: flex;
+   font-size: max(1.1rem, 12px)
```

#### 183. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1401-L1405` → after: `L1218-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1218-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1218-L1221) · [Before (L1401-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1401-L1405)

```diff
- 
-   .SeasonPassScreen .SeasonPassClaimAllButton,
-   .SeasonPassScreen .SeasonPassHyperUpsellButton,
-   .SeasonPassScreen .SeasonPassScreenRetry {
-     min-height: 40px
+   .SubscriptionManage .SubscriptionManageActions .SubscriptionManageCancel {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 184. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1409-L1417` → after: `L1225-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1225-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1225-L1227) · [Before (L1409-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1409-L1417)

```diff
- .SeasonPassHeader {
-   grid-gap: .75rem 0;
-   align-items: center;
-   background-color: #1d2540;
-   border-bottom: 1px solid #101010;
-   display: grid;
-   gap: .75rem 0;
-   grid-template-columns: auto minmax(0, 1fr) auto;
-   padding: 1rem 5.5rem 1rem 1.5rem
+ .SubscriptionManage .SubscriptionManageError,
+ .SubscriptionManage.SubscriptionManageError {
+   color: #f39898
```

#### 185. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1420-L1421` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1230-L1231) · [Before (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1420-L1421)

```diff
- .SeasonPassHeader.SeasonPassHeaderWithTabs {
-   padding-bottom: 0
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileSocialLinksList {
+   grid-template-columns: 1fr
```

#### 186. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1424` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1234) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1424)

```diff
- .SeasonPassHeader .SeasonPassHeaderTitleBlock {
+ .PlayerProfileSocialLinks {
```

#### 187. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1427` → after: `L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1237) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1427)

```diff
-   gap: .3rem
+   gap: .75rem
```

#### 188. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1430` → after: `L1240-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1240-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1240-L1248) · [Before (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1430)

```diff
- .SeasonPassHeader .SeasonPassHeaderTitleBlock .SeasonPassHeaderTitleRow {
+ .PlayerProfileSocialLinks .PlayerProfileSocialLinksList {
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-template-columns: repeat(auto-fill, minmax(max(min(100%, 18rem), (100% - .6rem)/2), 1fr));
+   max-width: 50rem
+ }
+ 
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink {
```

#### 189. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1433` → after: `L1252-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1252-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1252-L1257) · [Before (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1433)

```diff
-   gap: .6rem
+   gap: .85rem;
+   min-height: 3.9rem;
+   padding: 0 .85rem;
+   position: relative;
+   text-align: left;
+   transition: --boxOffset .1s, background-color .2s
```

#### 190. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1436-L1441` → after: `L1260-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1260-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1260-L1268) · [Before (L1436-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1436-L1441)

```diff
- .SeasonPassHeader .SeasonPassHeaderTitle {
-   font-size: 1.9rem;
-   font-weight: 900;
-   line-height: 1.1;
-   margin: 0;
-   text-shadow: -1px -1px 0 #101010, -1px 0 0 #101010, -1px 1px 0 #101010, 0 -1px 0 #101010, 0 0 0 #101010, 0 1px 0 #101010, 1px -1px 0 #101010, 1px 0 0 #101010, 1px 1px 0 #101010
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkMain {
+   align-items: center;
+   color: inherit;
+   display: flex;
+   flex: 1 1;
+   gap: .85rem;
+   min-width: 0;
+   padding: .7rem 0;
+   text-decoration: none
```

#### 191. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1444-L1446` → after: `L1271-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1271-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1271-L1280) · [Before (L1444-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1444-L1446)

```diff
- .SeasonPassHeader .SeasonPassHeaderTitle .svg-inline--fa,
- .SeasonPassHeader .SeasonPassHeaderTitle.svg-inline--fa {
-   paint-order: stroke fill
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.2rem;
+   height: 2.5rem;
+   justify-content: center;
+   overflow: hidden;
+   width: 2.5rem
```

#### 192. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1449-L1454` → after: `L1283-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1283-L1285) · [Before (L1449-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1449-L1454)

```diff
- .SeasonPassHeader .SeasonPassHeaderTitle .svg-inline--fa path:only-of-type,
- .SeasonPassHeader .SeasonPassHeaderTitle.svg-inline--fa path:only-of-type {
-   stroke: #101010;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon svg:not(.YoutubeIcon) {
+   height: 100%;
+   width: 100%
```

#### 193. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1457-L1459` → after: `L1288-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1288-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1288-L1291) · [Before (L1457-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1457-L1459)

```diff
- .SeasonPassHeader .SeasonPassHeaderInfo {
-   flex-shrink: 0;
-   font-size: 1.4rem
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkIcon.PlayerProfileSocialLinkIconYoutube {
+   min-width: 2.5rem;
+   overflow: visible;
+   width: auto
```

#### 194. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1462` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1294) · [Before (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1462)

```diff
- .SeasonPassHeader .SeasonPassHeaderProgress {
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkText {
```

#### 195. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1470-L1473` → after: `L1301-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1301-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1301-L1303) · [Before (L1470-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1470-L1473)

```diff
- .SeasonPassHeader .SeasonPassHeaderTimeLeft {
-   color: #d2d2d2;
-   font-size: .85rem;
-   font-weight: 800
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkText .PlayerProfileSocialLinkName {
+   font-weight: 800;
+   word-break: break-word
```

#### 196. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1476-L1480` → after: `L1306-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1306-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1306-L1307) · [Before (L1476-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1476-L1480)

```diff
- .SeasonPassHeader .SeasonPassClaimAllButton {
-   font-size: 1.1rem;
-   margin-left: 2rem;
-   min-height: 3.25rem;
-   padding: 0 1.4rem
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkText .PlayerProfileSocialLinkCount {
+   font-size: .85rem
```

#### 197. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1483-L1486` → after: `L1310-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1310-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1310-L1313) · [Before (L1483-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1483-L1486)

```diff
- .SeasonPassHeader .SeasonPassHeaderProgressRow {
-   align-items: center;
-   display: flex;
-   gap: .75rem
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkArrow {
+   flex-shrink: 0;
+   font-size: .9rem;
+   opacity: .7
```

#### 198. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1489-L1490` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1316-L1317) · [Before (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1489-L1490)

```diff
- .SeasonPassHeader .SeasonPassHeaderNextTier,
- .SeasonPassHeader .SeasonPassHeaderTierBadge {
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton {
+   --boxBackground: rgba(0, 0, 0, .2);
```

#### 199. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1496-L1497` → after: `L1324-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1324-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1324-L1329) · [Before (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1496-L1497)

```diff
-   font-weight: 900;
-   justify-content: center
+   font-size: .95rem;
+   height: 2rem;
+   justify-content: center;
+   padding: 0;
+   transition: background-color .2s;
+   width: 2rem
```

#### 200. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1500-L1506` → after: `L1332-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1332-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1332-L1335) · [Before (L1500-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1500-L1506)

```diff
- .SeasonPassHeader .SeasonPassHeaderTierBadge {
-   background-color: #ffb914;
-   box-shadow: inset 0 .2rem 0 #ffce5b, inset 0 -.25rem 0 #b3820e;
-   font-size: 1.6rem;
-   height: 3.25rem;
-   text-shadow: -2px -2px 0 #171d33, -2px -1px 0 #171d33, -2px 0 0 #171d33, -2px 1px 0 #171d33, -2px 2px 0 #171d33, -1px -2px 0 #171d33, -1px -1px 0 #171d33, -1px 0 0 #171d33, -1px 1px 0 #171d33, -1px 2px 0 #171d33, 0 -2px 0 #171d33, 0 -1px 0 #171d33, 0 0 0 #171d33, 0 1px 0 #171d3 … [truncated]
-   width: 3.25rem
+ @media(hover:hover) {
+   .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton:hover {
+     --boxBackground: rgba(57, 73, 128, .6)
+   }
```

#### 201. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1509-L1511` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1338-L1339) · [Before (L1509-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1509-L1511)

```diff
- .SeasonPassHeader .SeasonPassHeaderTierBadge .svg-inline--fa,
- .SeasonPassHeader .SeasonPassHeaderTierBadge.svg-inline--fa {
-   paint-order: stroke fill
+ .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton.pad-focused {
+   --boxBackground: rgba(57, 73, 128, .6)
```

#### 202. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1514-L1520` → after: `L1342-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1342-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1342-L1346) · [Before (L1514-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1514-L1520)

```diff
- .SeasonPassHeader .SeasonPassHeaderTierBadge .svg-inline--fa path:only-of-type,
- .SeasonPassHeader .SeasonPassHeaderTierBadge.svg-inline--fa path:only-of-type {
-   stroke: #171d33;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 4px;
-   stroke-linejoin: round
- }
+ @media(hover:none) {
+   .PlayerProfileSocialLinks .PlayerProfileSocialLink .PlayerProfileSocialLinkEditButton:active {
+     --boxBackground: rgba(57, 73, 128, .6)
+   }
+ }
```

#### 203. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1522-L1527` → after: `L1348-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1348-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1348-L1350) · [Before (L1522-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1522-L1527)

```diff
- .SeasonPassHeader .SeasonPassHeaderNextTier {
-   background-color: #171d33;
-   color: #d2d2d2;
-   font-size: 1.25rem;
-   height: 2.75rem;
-   width: 2.75rem
+ .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked {
+   cursor: pointer;
+   opacity: .85
```

#### 204. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1530-L1533` → after: `L1353-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1353-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1353-L1356) · [Before (L1530-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1530-L1533)

```diff
- .SeasonPassHeader .SeasonPassHeaderNextArrow {
-   color: #d2d2d2;
-   flex-shrink: 0;
-   font-size: 1.1rem
+ @media(hover:hover) {
+   .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked:hover {
+     opacity: 1
+   }
```

#### 205. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1536-L1542` → after: `L1359-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1359-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1359-L1360) · [Before (L1536-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1536-L1542)

```diff
- .SeasonPassHeader .SeasonPassHeaderBar {
-   background-color: #171d33;
-   border: 1px solid #101010;
-   flex: 1 1;
-   height: 1.9rem;
-   min-width: 0;
-   position: relative
+ .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked.pad-focused {
+   opacity: 1
```

#### 206. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1545-L1548` → after: `L1363-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1363-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1363-L1366) · [Before (L1545-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1545-L1548)

```diff
- .SeasonPassHeader .SeasonPassHeaderBar .SeasonPassHeaderBarFill {
-   background-color: #ffb914;
-   box-shadow: inset 0 .2rem 0 #ffce5b;
-   height: 100%
+ @media(hover:none) {
+   .PlayerProfileSocialLinks .PlayerProfileSocialLinkUnlinked:active {
+     opacity: 1
+   }
```

#### 207. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1551` → after: `L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1369) · [Before (L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1551)

```diff
- .SeasonPassHeader .SeasonPassHeaderBar .SeasonPassHeaderBarText {
+ .MemberCoreDelegation {
```

#### 208. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1554-L1558` → after: `L1374-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1374-L1375) · [Before (L1554-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1554-L1558)

```diff
-   font-size: .95rem;
-   inset: 0;
-   justify-content: center;
-   position: absolute;
-   white-space: nowrap
+   gap: 1.2rem;
+   padding: 1rem
```

#### 209. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1561-L1567` → after: `L1378-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1378-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1378-L1381) · [Before (L1561-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1561-L1567)

```diff
- .SeasonPassHeader .SeasonPassHeaderFootnotes {
-   display: flex;
-   flex-wrap: wrap;
-   font-size: .8rem;
-   font-weight: 800;
-   gap: .25rem 1rem;
-   justify-content: center
+ @media(orientation:portrait)and (max-width:600px) {
+   .MemberCoreDelegation {
+     flex-wrap: wrap
+   }
```

#### 210. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1570-L1571` → after: `L1384-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1384-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1384-L1385) · [Before (L1570-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1570-L1571)

```diff
- .SeasonPassHeader .SeasonPassHeaderFootnotes:empty {
-   display: none
+ .MemberCoreDelegation.MemberCoreDelegationCompact {
+   flex-wrap: nowrap
```

#### 211. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1574-L1576` → after: `L1388-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1388-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1388-L1389) · [Before (L1574-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1574-L1576)

```diff
- .SeasonPassHeader .SeasonPassHeaderBoost {
-   color: #1dd06d;
-   font-weight: 800
+ .MemberCoreDelegation.MemberCoreDelegationCompact .MemberCoreDelegationActions {
+   width: auto
```

#### 212. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1579-L1580` → after: `L1392-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1392-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1392-L1398) · [Before (L1579-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1579-L1580)

```diff
- .SeasonPassHeader .SeasonPassHeaderGuest {
-   color: #82b3f5
+ .MemberCoreDelegation .MemberCoreDelegationImage {
+   aspect-ratio: 16/9;
+   background-color: #2e3a66;
+   flex-shrink: 0;
+   overflow: hidden;
+   position: relative;
+   width: 8rem
```

#### 213. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1583-L1584` → after: `L1401-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1401-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1401-L1404) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1583-L1584)

```diff
- .SeasonPassHeader .SeasonPassHeaderHint {
-   color: #d2d2d2
+ @media(pointer:coarse)and (orientation:landscape)and (max-height:500px) {
+   .MemberCoreDelegation .MemberCoreDelegationImage {
+     width: max(8rem, 78.2222222222px)
+   }
```

#### 214. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1587-L1594` → after: `L1407-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1407-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1407-L1410) · [Before (L1587-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1587-L1594)

```diff
- .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle {
-   --boxBackground: transparent;
-   --boxEdgeWidth: 0px;
-   --boxRimWidth: 0px;
-   --boxStripDepth: 0px;
-   gap: .3rem;
-   grid-column: 1/-1;
-   justify-self: flex-start
+ @media(pointer:coarse)and (orientation:portrait)and (max-width:600px) {
+   .MemberCoreDelegation .MemberCoreDelegationImage {
+     width: max(8rem, 78.2222222222px)
+   }
```

#### 215. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1597-L1605` → after: `L1413-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1413-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1413-L1419) · [Before (L1597-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1597-L1605)

```diff
- .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption {
-   border-bottom: .2rem solid #d2d2d2;
-   border-left: none;
-   color: #fff;
-   cursor: pointer;
-   font-size: 1.05rem;
-   font-weight: 800;
-   min-width: 9rem;
-   padding: .55em 1.6em
+ .MemberCoreDelegation .MemberCoreDelegationText {
+   display: flex;
+   flex: 1 1 10rem;
+   flex-direction: column;
+   gap: .2rem;
+   min-width: 0;
+   overflow-wrap: anywhere
```

#### 216. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1608-L1612` → after: `L1422-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1422-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1422-L1423) · [Before (L1608-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1608-L1612)

```diff
- @media(hover:hover) {
-   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption:hover {
-     background-color: #394980;
-     border-bottom-color: #b3820e
-   }
+ .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationName {
+   font-size: 1.4rem
```

#### 217. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1615-L1617` → after: `L1426-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1426-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1426-L1429) · [Before (L1615-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1615-L1617)

```diff
- .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption.pad-focused {
-   background-color: #394980;
-   border-bottom-color: #b3820e
+ .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationGameName,
+ .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationStatus {
+   color: #d2d2d2;
+   font-size: 1.1rem
```

#### 218. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1620-L1624` → after: `L1432-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1432-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1432-L1434) · [Before (L1620-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1620-L1624)

```diff
- @media(hover:none) {
-   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption:active {
-     background-color: #394980;
-     border-bottom-color: #b3820e
-   }
+ .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationError {
+   color: #f39898;
+   font-size: 1.1rem
```

#### 219. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1627-L1630` → after: `L1437-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1437-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1437-L1440) · [Before (L1627-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1627-L1630)

```diff
- .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption.SegmentedToggleOptionSelected {
-   background-color: #3c4b68;
-   border-bottom-color: #ffb914;
-   color: #ffb914
+ .MemberCoreDelegation .MemberCoreDelegationActions {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .6rem
```

#### 220. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1633-L1637` → after: `L1443-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1443-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1443-L1446) · [Before (L1633-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1633-L1637)

```diff
- .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption[data-pressing] {
-   background-color: #2d384e;
-   border-bottom-color: #ffb914;
-   color: #ffb914;
-   transition: none
+ @media(orientation:portrait)and (max-width:600px) {
+   .MemberCoreDelegation .MemberCoreDelegationActions {
+     width: 100%
+   }
```

#### 221. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1640-L1645` → after: `L1449-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1449-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1449-L1454) · [Before (L1640-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1640-L1645)

```diff
- @media(max-height:500px) {
-   .SeasonPassHeader {
-     padding-bottom: .5rem;
-     padding-top: .5rem;
-     row-gap: .4rem
-   }
+ .MemberCoreDelegation .MemberCoreDelegationActions .MemberCoreDelegationButton {
+   align-items: center;
+   display: flex;
+   font-size: max(1rem, 12px);
+   justify-content: center
+ }
```

#### 222. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1647-L1648` → after: `L1456-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1456-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1456-L1460) · [Before (L1647-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1647-L1648)

```diff
-   .SeasonPassHeader .SeasonPassHeaderTitle {
-     font-size: 1.2rem
+ @media(pointer:coarse) {
+   .MemberCoreDelegation .MemberCoreDelegationActions .MemberCoreDelegationButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 223. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1651-L1654` → after: `L1464-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1464-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1464-L1468) · [Before (L1651-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1651-L1654)

```diff
-   .SeasonPassHeader .SeasonPassClaimAllButton {
-     font-size: .95rem;
-     min-height: 2.5rem
-   }
+ .MemberCoreDelegation .MemberCoreDevButton {
+   align-items: center;
+   display: flex;
+   flex-direction: column
+ }
```

#### 224. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1656-L1660` → after: `L1470-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1470-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1470-L1473) · [Before (L1656-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1656-L1660)

```diff
-   .SeasonPassHeader .SeasonPassHeaderTierBadge {
-     font-size: 1.2rem;
-     height: 2.4rem;
-     width: 2.4rem
-   }
+ .MemberCoreDelegation .MemberCoreDevButton .MemberCoreDevButtonNote {
+   color: #d2d2d2;
+   font-size: .8em
+ }
```

#### 225. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1662-L1665` → after: `L1475-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1475-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1475-L1484) · [Before (L1662-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1662-L1665)

```diff
-   .SeasonPassHeader .SeasonPassHeaderNextTier {
-     height: 2.1rem;
-     width: 2.1rem
-   }
+ .GiftCardRedeemStep {
+   --columnGap: 1.25rem;
+   text-wrap: balance;
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: var(--columnGap);
+   position: relative;
+   text-align: center
+ }
```

#### 226. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1667-L1669` → after: `L1486-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1486-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1486-L1489) · [Before (L1667-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1667-L1669)

```diff
-   .SeasonPassHeader .SeasonPassHeaderBar {
-     height: 1.4rem
-   }
+ .GiftCardRedeemStep .GiftCardRedeemText {
+   font-size: 1.25rem;
+   overflow-wrap: anywhere
+ }
```

#### 227. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1671-L1673` → after: `L1491-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1491-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1491-L1494) · [Before (L1671-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1671-L1673)

```diff
-   .SeasonPassHeader .SeasonPassHeaderHint {
-     display: none
-   }
+ .GiftCardRedeemStep .GiftCardRedeemInput {
+   font-size: 1.5rem;
+   padding: .5rem
+ }
```

#### 228. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1675-L1677` → after: `L1496-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1496-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1496-L1500) · [Before (L1675-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1675-L1677)

```diff
-   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption {
-     font-size: .9rem;
-     padding: .35em 1.4em
+ @media(pointer:coarse) {
+   .GiftCardRedeemStep .GiftCardRedeemInput {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 229. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1681-L1686` → after: `L1504-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1504-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1504-L1508) · [Before (L1681-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1681-L1686)

```diff
- @media(max-width:700px) {
-   .SeasonPassHeader {
-     gap: .6rem;
-     grid-template-columns: minmax(0, 1fr);
-     padding: .75rem 1rem
-   }
+ .GiftCardRedeemStep .GiftCardRedeemInput {
+   letter-spacing: .08em;
+   text-align: center;
+   text-transform: uppercase
+ }
```

#### 230. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1688-L1690` → after: `L1510-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1510-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1510-L1514) · [Before (L1688-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1688-L1690)

```diff
-   .SeasonPassHeader .SeasonPassHeaderProgress {
-     margin-left: 0
-   }
+ .GiftCardRedeemStep .GiftCardRedeemCode {
+   color: #f6f6f6;
+   font-size: 1.4rem;
+   letter-spacing: .08em
+ }
```

#### 231. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1692-L1694` → after: `L1516-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1516-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1516-L1519) · [Before (L1692-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1692-L1694)

```diff
-   .SeasonPassHeader .SeasonPassHeaderTitleBlock {
-     padding-right: 3.5rem
-   }
+ .GiftCardRedeemStep .GiftCardRedeemError {
+   color: #f39898;
+   font-size: 1.2rem
+ }
```

#### 232. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1696-L1698` → after: `L1521-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1521-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1521-L1524) · [Before (L1696-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1696-L1698)

```diff
-   .SeasonPassHeader .SeasonPassHeaderTitle {
-     font-size: 1.35rem
-   }
+ .GiftCardRedeemStep .GiftCardRedeemWait {
+   color: #ffd572;
+   font-size: 1.2rem
+ }
```

#### 233. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1700-L1702` → after: `L1526-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1526-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1526-L1530) · [Before (L1700-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1700-L1702)

```diff
-   .SeasonPassHeader .SeasonPassClaimAllButton {
-     display: none
-   }
+ .GiftCardRedeemStep .GiftCardRedeemPrimary {
+   align-self: center;
+   font-size: 1.4rem;
+   min-width: 9rem
+ }
```

#### 234. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1704-L1706` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1532) · [Before (L1704-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1704-L1706)

```diff
-   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle {
-     justify-self: stretch
-   }
+ @media(pointer:coarse) {
```

#### 235. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1708-L1710` → after: `L1534-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1534-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1534-L1538) · [Before (L1708-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1708-L1710)

```diff
-   .SeasonPassHeader .SeasonPassHeaderTabs.SegmentedToggle .SegmentedToggleOption {
-     flex: 1 1;
-     min-width: 0
+   .GiftCardRedeemStep .GiftCardRedeemPrimary,
+   .GiftCardRedeemStep .TextLinkButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
```

#### 236. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1714` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1542) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1714)

```diff
- .SeasonPassInfoTooltip {
+ .GiftCardRedeemStep .GiftCardRedeemLinks {
```

#### 237. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1716-L1721` → after: `L1544-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1544-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1544-L1546) · [Before (L1716-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1716-L1721)

```diff
-   flex-direction: column;
-   gap: .4rem;
-   margin: 0;
-   max-width: 22rem;
-   padding: 0 0 0 1.1rem;
-   text-align: left
+   flex-wrap: wrap;
+   gap: .4rem 1.5rem;
+   justify-content: center
```

#### 238. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1724-L1736` → after: `L1549-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1549-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1549-L1550) · [Before (L1724-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1724-L1736)

```diff
- .SeasonPassTrack {
-   --seasonPassColumnWidth: 10.75rem;
-   --seasonPassRoadHeight: 3.75rem;
-   --seasonPassRailMinHeight: 10rem;
-   --seasonPassRailHeight: clamp(var(--seasonPassRailMinHeight), calc((100cqh - var(--seasonPassRoadHeight))/2), 16rem);
-   --seasonPassHyperRail: #2e80ee;
-   --seasonPassFreeRail: #28335a;
-   --seasonPassBurstMinSize: 20rem;
-   container-type: size;
-   align-items: stretch;
-   display: flex;
-   flex: 1 1 auto;
-   min-height: 0
+ .GiftCardRedeemStep .LogoLoader {
+   align-self: center
```

#### 239. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1739-L1741` → after: `L1553-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1553-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1553-L1554) · [Before (L1739-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1739-L1741)

```diff
- .SeasonPassTrack .SeasonPassTrackLabels {
-   background-color: var(--seasonPassFreeRail);
-   border-right: 1px solid #101010;
+ .GiftCardRedeemStep.GiftCardRedeemDone .GiftCardRedeemAdded {
+   align-items: center;
```

#### 240. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1743-L1745` → after: `L1556-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1556-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1556-L1558) · [Before (L1743-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1743-L1745)

```diff
-   flex-direction: column;
-   flex-shrink: 0;
-   width: 13.5rem
+   font-size: 2.8rem;
+   gap: .3rem;
+   justify-content: center
```

#### 241. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1748-L1749` → after: `L1561-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1561-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1561-L1563) · [Before (L1748-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1748-L1749)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel {
-   box-sizing: border-box;
+ .GiftCardRedeemStep.GiftCardRedeemDone .GiftCardRedeemBalance {
+   align-items: center;
+   color: #f6f6f6;
```

#### 242. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1751-L1754` → after: `L1565-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1565-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1565-L1567) · [Before (L1751-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1751-L1754)

```diff
-   flex-direction: column;
-   gap: .9rem;
-   justify-content: center;
-   padding: 1.25rem 1.1rem
+   font-size: 1.3rem;
+   gap: .5rem;
+   justify-content: center
```

#### 243. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1757-L1760` → after: `L1570-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1570-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1570-L1572) · [Before (L1757-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1757-L1760)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree,
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
-   flex: 1 1;
-   min-height: 0
+ .GiftCardRedeemPopup {
+   max-width: calc(100vw - 2rem);
+   width: 30rem
```

#### 244. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1763-L1766` → after: `L1575-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1575-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1575-L1578) · [Before (L1763-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1763-L1766)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassTicket {
-   align-self: center;
-   font-size: .88rem;
-   width: 11.4em
+ @media(pointer:coarse) {
+   .GiftCardRedeemPopup .GiftCardRedeemStep>.PopupHeader+* {
+     margin-top: 12px
+   }
```

#### 245. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1769-L1773` → after: `L1581-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1581-L1582) · [Before (L1769-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1769-L1773)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
-   background: radial-gradient(ellipse at center, #5899f1, transparent), var(--seasonPassHyperRail);
-   gap: 1.75rem;
-   overflow: hidden;
-   position: relative
+ .DeleteAccountSubtitle .DeleteAccountSubtitleWarning+.DeleteAccountSubtitleWarning {
+   padding-top: .75rem
```

#### 246. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1776-L1788` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1585-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1585-L1586) · [Before (L1776-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1776-L1788)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
-   animation: SeasonPassHyperBurst 72s linear infinite;
-   aspect-ratio: 1;
-   background: repeating-conic-gradient(rgba(130, 179, 245, .35) 0 7deg, transparent 7deg 18deg);
-   content: "";
-   height: max(170%, var(--seasonPassBurstMinSize));
-   left: 50%;
-   -webkit-mask: radial-gradient(circle closest-side, #000 20%, rgba(0, 0, 0, .4));
-   mask: radial-gradient(circle closest-side, #000 20%, rgba(0, 0, 0, .4));
-   pointer-events: none;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%)
+ .DeleteAccountSubtitle .DeleteAccountSubtitleNote {
+   padding-top: 1rem
```

#### 247. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1791-L1794` → after: `L1589-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1589-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1589-L1593) · [Before (L1791-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1791-L1794)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
-     animation: none
-   }
+ .DeleteAccountSubtitle .DeleteAccountSubtitleLinks {
+   margin: .75rem auto 0;
+   max-width: 100%;
+   text-align: left;
+   width: 24rem
```

#### 248. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1797-L1803` → after: `L1596-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1596-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1596-L1601) · [Before (L1797-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1797-L1803)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper[data-off-screen]:before,
- html[data-app-covered] .WholeAppWrapper .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper:before {
-   animation-play-state: paused
- }
- 
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper.SeasonPassTrackLabelWithUpsell:before {
-   top: 40%
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersError {
+   align-items: center;
+   color: #f39898;
+   display: flex;
+   font-size: 1rem;
+   gap: .75rem
```

#### 249. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1806-L1807` → after: `L1604-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1604-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1604-L1606) · [Before (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1806-L1807)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper>* {
-   position: relative
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersEmpty {
+   color: #d2d2d2;
+   font-size: 1rem
```

#### 250. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1810-L1811` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1609-L1610) · [Before (L1810-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1810-L1811)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell {
-   align-items: stretch;
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersList {
+   display: flex;
```

#### 251. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1813` → after: `L1612-L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1612-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1612-L1617) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1813)

```diff
-   gap: .9rem
+   gap: .5rem;
+   list-style: none;
+   margin: 0;
+   max-height: 20rem;
+   overflow-y: auto;
+   padding: 0
```

#### 252. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1816-L1820` → after: `L1620-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1620-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1620-L1624) · [Before (L1816-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1816-L1820)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
-   color: #fff;
-   font-size: .875rem;
-   max-width: none;
-   text-align: left
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersList .BlockedAndIgnoredPlayer {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
+   gap: .75rem
```

#### 253. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1823-L1826` → after: `L1627-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1627-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1627-L1630) · [Before (L1823-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1823-L1826)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell .SeasonPassHyperUpsellButton {
-   font-size: .95rem;
-   min-height: 2.75rem;
-   width: 100%
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersList .BlockedAndIgnoredPlayer .BlockedAndIgnoredPlayerName {
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis
```

#### 254. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1829-L1832` → after: `L1633-L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1633-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1633-L1634) · [Before (L1829-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1829-L1832)

```diff
- .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell .SeasonPassHyperUpsellGifts {
-   align-self: center;
-   flex-wrap: wrap;
-   justify-content: center
+ .BlockedAndIgnoredPlayers .BlockedAndIgnoredPlayersList .BlockedAndIgnoredPlayer .DarkBlueButton {
+   margin-left: auto
```

#### 255. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1835-L1838` → after: `L1637-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1637-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1637-L1639) · [Before (L1835-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1835-L1838)

```diff
- @media(pointer:coarse) {
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell {
-     gap: max(.9rem, 16px)
-   }
+ .SettingsMenuInviteHeader,
+ .SettingsMenuLanguageLabel {
+   margin-bottom: .5rem
```

#### 256. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1841-L1842` → after: `L1642-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1642-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1642-L1643) · [Before (L1841-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1841-L1842)

```diff
- .SeasonPassTrack .SeasonPassTrackScroller {
-   background: linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
+ .SettingsMenuLanguageOption {
+   align-items: center;
```

#### 257. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1844-L1848` → after: `L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1645) · [Before (L1844-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1844-L1848)

```diff
-   flex: 1 1 auto;
-   min-width: 0;
-   overflow-x: auto;
-   overflow-y: hidden;
-   scrollbar-width: none
+   gap: 1rem
```

#### 258. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1851` → after: `L1648-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1648-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1648-L1663) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1851)

```diff
- .SeasonPassTrack .SeasonPassTrackRow {
+ .SettingsMenuLanguageOption img {
+   -ms-interpolation-mode: nearest-neighbor;
+   height: 1.2rem;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   width: 1.8rem
+ }
+ 
+ .SettingsMenuLanguageOptionCode {
+   color: #949494
+ }
+ 
+ .SettingsGamePicks {
+   align-items: center;
```

#### 259. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1853-L1855` → after: `L1665-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1665-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1665-L1666) · [Before (L1853-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1853-L1855)

```diff
-   margin: auto 0;
-   padding: 0 1.5rem;
-   width: max-content
+   gap: 1rem;
+   justify-content: space-between
```

#### 260. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1858` → after: `L1669-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1669-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1669-L1670) · [Before (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1858)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn {
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettings {
+   align-items: flex-start;
```

#### 261. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1861-L1863` → after: `L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1673) · [Before (L1861-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1861-L1863)

```diff
-   flex-shrink: 0;
-   height: calc(var(--seasonPassRailHeight)*2 + var(--seasonPassRoadHeight));
-   width: var(--seasonPassColumnWidth)
+   gap: .5rem
```

#### 262. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1866-L1868` → after: `L1676-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1676-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1676-L1678) · [Before (L1866-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1866-L1868)

```diff
- .SeasonPassTrack .SeasonPassTrackSlot {
-   box-sizing: border-box;
-   display: flex
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsTargets,
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsText {
+   color: #d2d2d2
```

#### 263. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1871-L1872` → after: `L1681-L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1681-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1681-L1683) · [Before (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1871-L1872)

```diff
- .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile {
-   flex: 1 1 auto
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .PushNotificationSettingsTargets {
+   margin: 0;
+   padding-left: 1.25rem
```

#### 264. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1875-L1878` → after: `L1686-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1686-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1686-L1687) · [Before (L1875-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1875-L1878)

```diff
- .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free,
- .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
-   flex: 1 1;
-   min-height: 0
+ .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .DailyDropSettingFailed .SettingNote {
+   color: #f39898
```

#### 265. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1881-L1882` → after: `L1690-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1690-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1690-L1691) · [Before (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1881-L1882)

```diff
- .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
-   padding: 1.25rem .8rem .9rem
+ .NotificationSettingLevelsInfo {
+   text-align: left
```

#### 266. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1885-L1886` → after: `L1694-L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1694-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1694-L1700) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1885-L1886)

```diff
- .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
-   padding: .9rem .8rem 1.25rem
+ .CrosshairStage {
+   isolation: isolate;
+   overflow: hidden;
+   position: relative;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none
```

#### 267. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1889-L1896` → after: `L1703-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1703-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1703-L1705) · [Before (L1889-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1889-L1896)

```diff
- .SeasonPassTrack .SeasonPassTrackRoad {
-   --seasonPassRoadBadgeHalf: 1.375rem;
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   height: var(--seasonPassRoadHeight);
-   justify-content: center;
-   position: relative
+ .CrosshairStage .CrosshairStageHold {
+   inset: 0;
+   position: absolute
```

#### 268. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1899-L1905` → after: `L1708-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1708-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1708-L1711) · [Before (L1899-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1899-L1905)

```diff
- .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadHalf {
-   background-color: #171d33;
-   height: .5rem;
-   margin-top: -.25rem;
-   position: absolute;
-   top: 50%;
-   width: 50%
+ .CrosshairBackdrops {
+   display: flex;
+   flex-wrap: wrap;
+   gap: max(.4rem, 5px)
```

#### 269. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1908-L1909` → after: `L1714-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1714-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1714-L1717) · [Before (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1908-L1909)

```diff
- .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadHalf.SeasonPassTrackRoadFilled {
-   background-color: #ffb914
+ .CrosshairBackdropSwatch {
+   border: 2px solid hsla(0, 0%, 100%, .35);
+   cursor: pointer;
+   padding: 0
```

#### 270. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1912-L1913` → after: `L1720-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1720-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1720-L1722) · [Before (L1912-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1912-L1913)

```diff
- .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadLeft {
-   left: 0
+ .CrosshairBackdropSwatch.Selected {
+   border-color: #fff;
+   box-shadow: 0 0 0 2px #ffb914
```

#### 271. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1916-L1917` → after: `L1725-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1725-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1725-L1727) · [Before (L1916-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1916-L1917)

```diff
- .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadRight {
-   right: 0
+ .CrosshairBackdropSwatch {
+   height: max(1.9rem, 28px);
+   width: max(1.9rem, 28px)
```

#### 272. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1920-L1927` → after: `L1730-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1730-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1730-L1734) · [Before (L1920-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1920-L1927)

```diff
- .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadProgress {
-   --seasonPassRoadProgress: calc(var(--seasonPassRoadFill)*(100% - var(--seasonPassRoadBadgeHalf)));
-   background-color: #ffb914;
-   bottom: 0;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: var(--seasonPassRoadProgress)
+ .CrosshairPresets {
+   grid-gap: .5rem;
+   display: grid;
+   gap: .5rem;
+   grid-template-columns: repeat(auto-fill, minmax(5.5rem, 1fr))
```

#### 273. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1930-L1931` → after: `L1737-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1737-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1737-L1740) · [Before (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1930-L1931)

```diff
- .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadRight .SeasonPassTrackRoadProgress {
-   --seasonPassRoadProgress: calc(var(--seasonPassRoadBadgeHalf) + var(--seasonPassRoadFill)*(100% - var(--seasonPassRoadBadgeHalf)))
+ .CrosshairPreset {
+   border: 2px solid hsla(0, 0%, 100%, .35);
+   cursor: pointer;
+   padding: 0
```

#### 274. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1934-L1935` → after: `L1743-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1743-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1743-L1745) · [Before (L1934-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1934-L1935)

```diff
- .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTierNode {
-   z-index: 3
+ .CrosshairPreset.Selected {
+   border-color: #fff;
+   box-shadow: 0 0 0 2px #ffb914
```

#### 275. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1938-L1941` → after: `L1748-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1748-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1748-L1754) · [Before (L1938-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1938-L1941)

```diff
- @media(max-height:760px) {
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellText {
-     display: none
-   }
+ .CrosshairPreset {
+   background: #171d33;
+   color: #fff;
+   display: flex;
+   flex-direction: column;
+   font: inherit;
+   overflow: hidden
```

#### 276. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1944` → after: `L1757-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1757-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1757-L1762) · [Before (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1944)

```diff
- @media(max-height:380px) {
+ .CrosshairPreset .CrosshairPresetStage {
+   height: 4.5rem;
+   overflow: hidden;
+   pointer-events: none;
+   position: relative
+ }
```

#### 277. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1946-L1949` → after: `L1764-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1764-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1764-L1766) · [Before (L1946-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1946-L1949)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGifts {
-     display: none
-   }
+ .CrosshairPreset .CrosshairPresetName {
+   font-size: .95rem;
+   padding: .25rem
```

#### 278. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1952-L1955` → after: `L1769-L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1769-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1769-L1773) · [Before (L1952-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1952-L1955)

```diff
- @media(max-height:500px) {
-   .SeasonPassTrack {
-     --seasonPassColumnWidth: 8rem
-   }
+ .CrosshairShare {
+   display: flex;
+   flex-direction: column;
+   gap: .6rem
+ }
```

#### 279. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1957-L1959` → after: `L1775-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1775-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1775-L1780) · [Before (L1957-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1957-L1959)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabels {
-     width: 10rem
-   }
+ .CrosshairShare .CrosshairShareRow {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem
+ }
```

#### 280. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1961-L1965` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1782-L1786) · [Before (L1961-L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1961-L1965)

```diff
-   .SeasonPassTrack {
-     --seasonPassRoadHeight: 2.75rem;
-     --seasonPassRailMinHeight: 7rem;
-     --seasonPassBurstMinSize: 15rem
-   }
+ .CrosshairShare .CrosshairPaste {
+   align-self: stretch;
+   flex: 1 1 12rem;
+   min-width: 0
+ }
```

#### 281. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1967-L1970` → after: `L1788-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1788-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1788-L1795) · [Before (L1967-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1967-L1970)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel {
-     gap: .4rem;
-     padding: .5rem .75rem
-   }
+ .CrosshairShare .CrosshairCode {
+   background: #171d33;
+   border: 1px solid hsla(0, 0%, 96%, .1);
+   color: #fff;
+   font-family: monospace;
+   font-size: 1.1rem;
+   padding: .45rem .6rem
+ }
```

#### 282. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1972-L1974` → after: `L1797-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1797-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1797-L1799) · [Before (L1972-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1972-L1974)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
-     gap: 1.4rem
-   }
+ .CrosshairShare>[aria-live]:empty {
+   margin-top: -.6rem
+ }
```

#### 283. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1976-L1978` → after: `L1801-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1801-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1801-L1804) · [Before (L1976-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1976-L1978)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassTicket {
-     font-size: .6rem
-   }
+ .CrosshairShare .CrosshairShareNote {
+   color: #1dd06d;
+   font-size: 1rem
+ }
```

#### 284. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1980-L1985` → after: `L1806-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1806-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1806-L1808) · [Before (L1980-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1980-L1985)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftTextFull,
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellText,
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift {
-     display: none
-   }
+ .CrosshairShare .CrosshairShareNote.Error {
+   color: #ffb914
+ }
```

#### 285. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1987-L1989` → after: `L1810-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1810-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1810-L1814) · [Before (L1987-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1987-L1989)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftTextShort {
-     display: inline
-   }
+ .CrosshairCategory .CrosshairPreviewSticky {
+   position: sticky;
+   top: 0;
+   z-index: 2
+ }
```

#### 286. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1991-L1993` → after: `L1816-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1816-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1816-L1818) · [Before (L1991-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1991-L1993)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassHyperUpsellButton .ButtonBody {
-     white-space: normal
-   }
+ .CrosshairCategory .CrosshairPreviewStage {
+   height: clamp(8rem, 24vh, 13rem)
+ }
```

#### 287. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1995-L1997` → after: `L1820-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1820-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1820-L1832) · [Before (L1995-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1995-L1997)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
-     padding: .75rem .55rem .6rem
-   }
+ .CrosshairCategory .CrosshairPreviewBar {
+   align-items: center;
+   background: linear-gradient(transparent, rgba(0, 0, 0, .5));
+   bottom: 0;
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   justify-content: space-between;
+   left: 0;
+   padding: .5rem;
+   position: absolute;
+   right: 0
+ }
```

#### 288. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L1999-L2001` → after: `L1834-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1834-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1834-L1836) · [Before (L1999-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L1999-L2001)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
-     padding: .6rem .55rem 1.2rem
-   }
+ .CrosshairCategory .CrosshairPreviewBar .CrosshairFullScreenButton {
+   background-color: rgba(0, 0, 0, .55)
+ }
```

#### 289. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2003-L2005` → after: `L1838-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1838-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1838-L1845) · [Before (L2003-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2003-L2005)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardIcon {
-     font-size: 2.25rem
-   }
+ .CrosshairBackdropSwatch.CrosshairGameSwatch {
+   align-items: center;
+   background: rgba(0, 0, 0, .55);
+   color: #fff;
+   display: flex;
+   font-size: 1rem;
+   justify-content: center
+ }
```

#### 290. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2007-L2010` → after: `L1847-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1847-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1847-L1856) · [Before (L2007-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2007-L2010)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardTileName {
-     font-size: .75rem;
-     height: 2.4rem
-   }
+ .CrosshairFullScreen {
+   color: #fff;
+   inset: 0;
+   pointer-events: all;
+   position: fixed;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none;
+   z-index: 21
+ }
```

#### 291. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2012-L2014` → after: `L1858-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1858-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1858-L1868) · [Before (L2012-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2012-L2014)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile.SeasonPassRewardTile-claimable .SeasonPassRewardTileNameText {
-     visibility: hidden
-   }
+ .CrosshairFullScreen .CrosshairFullScreenPanel {
+   --boxBackground: rgba(34, 44, 77, .95);
+   bottom: max(var(--notchBottom), 1rem);
+   display: flex;
+   flex-direction: column;
+   overflow: hidden;
+   position: absolute;
+   right: max(var(--notchRight), 1rem);
+   top: max(var(--notchTop), 1rem);
+   width: min(26rem, 40vw)
+ }
```

#### 292. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2016-L2018` → after: `L1870-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1870-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1870-L1871) · [Before (L2016-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2016-L2018)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile.SeasonPassRewardTile-claimable.SeasonPassRewardTile-superGemBonus .SeasonPassRewardTileName {
-     height: 2.4rem
-   }
+ .CrosshairFullScreen .CrosshairFullScreenPanel.Collapsed {
+   bottom: auto
```

#### 293. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2021-L2022` → after: `L1874-L8946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L1874-L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L1874-L8946) · [Before (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2021-L2022)

```diff
- @media(max-width:700px) {
-   .SeasonPassTrack {
+ .CrosshairFullScreen .CrosshairFullScreenBar {
+   align-items: flex-start;
+   display: flex;
+   gap: .5rem;
+   padding: .6rem
+ }
+ 
+ .CrosshairFullScreen .CrosshairFullScreenBar .CrosshairBackdrops {
+   flex: 1 1;
+   min-width: 0
+ }
+ 
+ .CrosshairFullScreen .CrosshairFullScreenBar .CrosshairBackdropSwatch,
+ .CrosshairFullScreen .CrosshairFullScreenBar .CrosshairFullScreenDone,
+ .CrosshairFullScreen .CrosshairFullScreenBar .CrosshairPanelToggle {
+   flex: none
+ ... (7057 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2026-L2027` → after: `L8950-L9323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L8950-L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L8950-L9323) · [Before (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2026-L2027)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabels {
-     display: none
+   .SeasonPassTrack .SeasonPassTrackLabels {
+     display: none
+   }
+ }
+ 
+ @media(orientation:portrait) {
+   .SeasonPassTrack {
+     --seasonPassRoadHeight: 3.5rem;
+     --seasonPassRowHeight: 8.25rem;
+     --seasonPassFinalRowHeight: 11rem;
+     --seasonPassBurstMinSize: calc(100vw - 2rem);
+     flex-direction: column
+   }
+ 
+   .SeasonPassTrack .SeasonPassTrackLabels {
+     background: linear-gradient(to right, var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
+ ... (358 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2031-L2035` → after: `L9327-L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9327-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9327-L9334) · [Before (L2031-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2031-L2035)

```diff
- @media(max-width:700px)and (orientation:portrait) {
-   .SeasonPassTrack {
-     --seasonPassRoadHeight: 3.5rem;
-     --seasonPassBurstMinSize: calc(100vw - 2rem);
-     flex-direction: column
+ @media(orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal {
+     bottom: 0;
+     height: calc(var(--seasonPassFinalRowHeight) + var(--seasonPassFinalFade));
+     padding-left: 0;
+     padding-top: var(--seasonPassFinalFade);
+     right: auto;
+     width: auto
```

#### 296. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2038` → after: `L9337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9337) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2038)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabels {
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before {
```

#### 297. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2040-L2045` → after: `L9339-L9341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9339-L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9339-L9341) · [Before (L2040-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2040-L2045)

```diff
-     border-bottom: 1px solid #101010;
-     border-right: none;
-     display: grid;
-     grid-template-areas: "hyper . free";
-     grid-template-columns: minmax(0, 1fr) var(--seasonPassRoadHeight) minmax(0, 1fr);
-     width: auto
+     inset: 0;
+     -webkit-mask: linear-gradient(transparent, #000 var(--seasonPassFinalFade));
+     mask: linear-gradient(transparent, #000 var(--seasonPassFinalFade))
```

#### 298. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2048-L2050` → after: `L9344-L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9344-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9344-L9350) · [Before (L2048-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2048-L2050)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel {
-     align-items: center;
-     padding: .5rem 0
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft {
+     height: calc(50% + var(--seasonPassFinalFade));
+     left: 50%;
+     -webkit-mask: linear-gradient(transparent, #000 var(--seasonPassFinalFade));
+     mask: linear-gradient(transparent, #000 var(--seasonPassFinalFade));
+     top: calc(var(--seasonPassFinalFade)*-1);
+     width: .5rem
```

#### 299. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2053-L2055` → after: `L9353-L9354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9353-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9353-L9354) · [Before (L2053-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2053-L2055)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel .SeasonPassTicket {
-     align-self: center;
-     font-size: .6rem
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft:not(.SeasonPassTrackRoadFilled) {
+     background: repeating-linear-gradient(#171d33 0 .5rem, transparent .5rem 1rem)
```

#### 300. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2058-L2060` → after: `L9357-L9359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9357-L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9357-L9359) · [Before (L2058-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2058-L2060)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree,
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
-     height: auto
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft .SeasonPassTrackRoadProgress {
+     left: 0;
+     top: var(--seasonPassFinalFade)
```

#### 301. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2063-L2066` → after: `L9362-L9363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9362-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9362-L9363) · [Before (L2063-L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2063-L2066)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
-     background: none;
-     border: none;
-     grid-area: hyper
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot:before {
+     width: 100%
```

#### 302. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2069-L2070` → after: `L9366-L9367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9366-L9367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9366-L9367) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2069-L2070)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper .SeasonPassHyperUpsell {
-     display: none
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
+     padding: .5rem .75rem .9rem .25rem
```

#### 303. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2073-L2074` → after: `L9370-L9371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9370-L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9370-L9371) · [Before (L2073-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2073-L2074)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper.SeasonPassTrackLabelWithUpsell:before {
-     top: 50%
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
+     padding: .5rem .25rem .9rem .75rem
```

#### 304. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2077-L2079` → after: `L9374-L9376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9374-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9374-L9376) · [Before (L2077-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2077-L2079)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree {
-     grid-area: free;
-     margin: 0
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large {
+     align-content: flex-start;
+     flex-wrap: wrap
```

#### 305. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2082-L2088` → after: `L9379-L9380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9379-L9380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9379-L9380) · [Before (L2082-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2082-L2088)

```diff
-   .SeasonPassTrack .SeasonPassTrackScroller {
-     background: linear-gradient(to right, var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
-     display: block;
-     flex: 1 1;
-     min-height: 0;
-     overflow-x: hidden;
-     overflow-y: auto
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
+     font-size: 2.5rem
```

#### 306. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2091-L2094` → after: `L9383-L9384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9383-L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9383-L9384) · [Before (L2091-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2091-L2094)

```diff
-   .SeasonPassTrack .SeasonPassTrackRow {
-     flex-direction: column;
-     padding: .25rem 0 1rem;
-     width: auto
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileName {
+     flex: 1 1
```

#### 307. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2097-L2102` → after: `L9387-L9390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9387-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9387-L9390) · [Before (L2097-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2097-L2102)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn {
-     display: grid;
-     grid-template-areas: "hyper road free";
-     grid-template-columns: minmax(0, 1fr) var(--seasonPassRoadHeight) minmax(0, 1fr);
-     height: 8.25rem;
-     width: auto
+   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
+     flex-basis: calc(100% + 1rem);
+     font-size: .65rem;
+     margin: -.5rem -.5rem 0
```

#### 308. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2105-L2107` → after: `L9394-L9437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9394-L9437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9394-L9437) · [Before (L2105-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2105-L2107)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free,
-   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
-     height: auto
+ .SeasonPassTrack.SeasonPassTrackHyperLocked {
+   --seasonPassHyperRail: #1f447c
+ }
+ 
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
+   background: repeating-linear-gradient(-45deg, rgba(23, 29, 51, .35) 0 1.1rem, transparent 1.1rem 2.2rem) 100% 0/3.1112698372rem 50% repeat-x, linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%) repeat-x var(--seasonPassFreeRail)
+ }
+ 
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper {
+   background: radial-gradient(ellipse at center, #2973d6, transparent) no-repeat, var(--seasonPassHyperRail)
+ }
+ 
+ .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper:before {
+   background: repeating-conic-gradient(rgba(130, 179, 245, .12) 0 7deg, transparent 7deg 18deg)
+ }
+ ... (28 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2110-L2112` → after: `L9441-L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9441-L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9441-L9449) · [Before (L2110-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2110-L2112)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
-     grid-area: free;
-     padding: .5rem .75rem .9rem .25rem
+ @media(orientation:landscape)and (min-width:701px) {
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
+     background-origin: border-box;
+     background-position: 100%;
+     background-size: calc(100% + var(--menuBleed-left, 0px)) 100%;
+     border-left: var(--menuBleed-left, 0) solid transparent;
+     clip-path: inset(0);
+     margin-left: calc(var(--menuBleed-left, 0px)*-1);
+     overflow: visible
```

#### 310. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2115-L2116` → after: `L9452-L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9452-L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9452-L9455) · [Before (L2115-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2115-L2116)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-free .SeasonPassRewardTileStateMark {
-     right: .25rem
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree {
+     background-color: var(--seasonPassFreeRail);
+     border-left: var(--menuBleed-left, 0) solid transparent;
+     margin-left: calc(var(--menuBleed-left, 0px)*-1)
```

#### 311. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2119-L2121` → after: `L9458-L9461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9458-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9458-L9461) · [Before (L2119-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2119-L2121)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
-     grid-area: hyper;
-     padding: .5rem .25rem .9rem .75rem
+   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree,
+   .SeasonPassTrack .SeasonPassTrackScroller {
+     border-bottom: var(--menuBleed-bottom, 0) solid transparent;
+     margin-bottom: calc(var(--menuBleed-bottom, 0px)*-1)
```

#### 312. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2124-L2126` → after: `L9464-L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9464-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9464-L9466) · [Before (L2124-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2124-L2126)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper .SeasonPassRewardTilePadlock {
-     left: -.6rem;
-     right: auto
+   .SeasonPassTrack .SeasonPassTrackScroller {
+     border-right: var(--menuBleed-right, 0) solid transparent;
+     margin-right: calc(var(--menuBleed-right, 0px)*-1)
```

#### 313. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2129-L2133` → after: `L9470-L9475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9470-L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9470-L9475) · [Before (L2129-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2129-L2133)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile {
-     flex-direction: row;
-     gap: .5rem;
-     justify-content: flex-start;
-     padding: .5rem
+ @media(orientation:landscape)and (max-width:700px) {
+   .SeasonPassTrack .SeasonPassTrackScroller {
+     border-left: var(--menuBleed-left, 0) solid transparent;
+     border-right: var(--menuBleed-right, 0) solid transparent;
+     margin-left: calc(var(--menuBleed-left, 0px)*-1);
+     margin-right: calc(var(--menuBleed-right, 0px)*-1)
```

#### 314. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2136-L2142` → after: `L9479-L9496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9479-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9479-L9496) · [Before (L2136-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2136-L2142)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardIcon {
-     container-type: normal;
-     align-self: center;
-     background: none;
-     flex: none;
-     font-size: 2rem;
-     padding: 0
+ .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
+   align-items: center;
+   display: flex;
+   flex: none;
+   padding-left: 1rem
+ }
+ 
+ .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll .SeasonPassTrackUnlockAllLabel {
+   align-items: center;
+   display: flex;
+   gap: .4rem;
+   white-space: nowrap
+ }
+ 
+ @media(orientation:portrait) {
+   .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
+ ... (2 more added lines; see GitHub link above)
```

#### 315. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2145-L2147` → after: `L9500-L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9500-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9500-L9560) · [Before (L2145-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2145-L2147)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardIcon .SeasonPassRewardIconPreview {
-     height: 1.8em;
-     width: 1.8em
+ .SeasonGifting .SeasonGiftingExplainer {
+   gap: .9rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow {
+   align-items: center;
+   display: flex;
+   gap: .5rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow .SeasonGiftingExplainerInfo {
+   flex-shrink: 0;
+   font-size: 1.2rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerText {
+ ... (45 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2150-L2158` → after: `L9564-L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9564-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9564-L9570) · [Before (L2150-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2150-L2158)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile .SeasonPassRewardTileName {
-     background: none;
-     border: none;
-     flex: 1 1 auto;
-     height: auto;
-     justify-content: flex-start;
-     min-width: 0;
-     padding: 0;
-     text-align: left
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize.pad-focused {
+   background-color: #394980
+ }
+ 
+ @media(hover:none) {
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize:active {
+     background-color: #394980
```

#### 317. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2161-L2163` → after: `L9619-L9625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9619-L9625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9619-L9625) · [Before (L2161-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2161-L2163)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile.SeasonPassRewardTile-claimable .SeasonPassRewardTileName {
-     align-items: center;
-     padding: 0
+ .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerCta.SeasonGiftingExplainerTierGift {
+   margin-top: 0
+ }
+ 
+ @media(max-width:900px) {
+   .SeasonGifting .SeasonGiftingExplainer {
+     gap: .6rem
```

#### 318. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2166-L2168` → after: `L9628-L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9628-L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9628-L9633) · [Before (L2166-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2166-L2168)

```diff
-   .SeasonPassTrack .SeasonPassTrackSlot .SeasonPassRewardTile.SeasonPassRewardTile-claimable.SeasonPassRewardTile-superGemBonus .SeasonPassRewardTileName {
-     height: auto;
-     padding: 0
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrizes {
+     grid-gap: .4rem;
+     display: grid;
+     gap: .4rem;
+     grid-auto-columns: minmax(0, 1fr);
+     grid-auto-flow: column
```

#### 319. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2171-L2174` → after: `L9636-L9637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9636-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9636-L9637) · [Before (L2171-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2171-L2174)

```diff
-   .SeasonPassTrack .SeasonPassTrackRoad {
-     align-self: stretch;
-     grid-area: road;
-     height: auto
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerDivider {
+     display: none
```

#### 320. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2177-L2182` → after: `L9640-L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9640-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9640-L9643) · [Before (L2177-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2177-L2182)

```diff
-   .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadHalf {
-     height: 50%;
-     left: 50%;
-     margin: 0 0 0 -.25rem;
-     top: auto;
-     width: .5rem
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize {
+     flex-direction: column;
+     gap: .2rem;
+     padding: .35rem .2rem
```

#### 321. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2185-L2186` → after: `L9646-L9648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9646-L9648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9646-L9648) · [Before (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2185-L2186)

```diff
-   .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadLeft {
-     top: 0
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerThumb {
+     height: 2.6rem;
+     width: 2.6rem
```

#### 322. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2189-L2191` → after: `L9651-L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9651-L9652) · [Before (L2189-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2189-L2191)

```diff
-   .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadRight {
-     bottom: 0;
-     right: auto
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerPrizeName {
+     display: none
```

#### 323. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2194-L2198` → after: `L9655-L9656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9655-L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9655-L9656) · [Before (L2194-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2194-L2198)

```diff
-   .SeasonPassTrack .SeasonPassTrackRoad .SeasonPassTrackRoadProgress {
-     bottom: auto;
-     height: var(--seasonPassRoadProgress);
-     right: 0;
-     width: auto
+   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize .SeasonGiftingExplainerEarnedBy {
+     font-size: .75rem
```

#### 324. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2202-L2205` → after: `L9660-L9679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9660-L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9660-L9679) · [Before (L2202-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2202-L2205)

```diff
- @keyframes SeasonPassHyperBurst {
-   0% {
-     transform: translate(-50%, -50%)
-   }
+ .MenuBarWallet {
+   align-items: center;
+   background: none;
+   border: none;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   display: flex;
+   flex-shrink: 0;
+   font: inherit;
+   font-size: 1.6rem;
+   height: 4rem;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: 0 1rem;
+ ... (4 more added lines; see GitHub link above)
```

#### 325. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2207-L2208` → after: `L9681-L9683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9681-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9681-L9683) · [Before (L2207-L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2207-L2208)

```diff
-   to {
-     transform: translate(-50%, -50%) rotate(1turn)
+ @media(max-width:600px) {
+   .MenuBarWallet {
+     height: max(4rem, 48px)
```

#### 326. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2212-L2214` → after: `L9687-L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9687-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9687-L9689) · [Before (L2212-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2212-L2214)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
+ @media(hover:hover) {
+   .MenuBarWallet:hover {
+     background-color: #394980
```

#### 327. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2217-L2219` → after: `L9693-L9694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9693-L9694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9693-L9694) · [Before (L2217-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2217-L2219)

```diff
-   to {
-     transform: translateX(88.88889%)
-   }
+ .MenuBarWallet.pad-focused {
+   background-color: #394980
```

#### 328. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2222-L2224` → after: `L9697-L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9697-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9697-L9699) · [Before (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2222-L2224)

```diff
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
+ @media(hover:none) {
+   .MenuBarWallet:active {
+     background-color: #394980
```

#### 329. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2228-L2231` → after: `L9703-L9706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9703-L9706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9703-L9706) · [Before (L2228-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2228-L2231)

```diff
- @keyframes fadeIn {
-   0% {
-     opacity: 0
-   }
+ .MenuBarWallet[data-pressing] {
+   background-color: #3c4b68;
+   transition: none
+ }
```

#### 330. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2233-L2235` → after: `L9708-L9710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9708-L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9708-L9710) · [Before (L2233-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2233-L2235)

```diff
-   to {
-     opacity: 1
-   }
+ .MenuPageTabs {
+   display: flex;
+   overflow: hidden
```

#### 331. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2238-L2242` → after: `L9713-L9718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9713-L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9713-L9718) · [Before (L2238-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2238-L2242)

```diff
- @keyframes fadeInScaleUp {
-   0% {
-     opacity: 0;
-     transform: scale(.6)
-   }
+ .MenuPageTabs .MenuPageTabsRow {
+   display: flex;
+   flex: none;
+   font-size: 1.2rem;
+   gap: .4rem
+ }
```

#### 332. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2244-L2247` → after: `L9720-L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9720-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9720-L9734) · [Before (L2244-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2244-L2247)

```diff
-   50% {
-     opacity: 1;
-     transform: scale(1.1)
-   }
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab {
+   align-items: center;
+   box-shadow: inset 0 -.2rem 0 #d2d2d2;
+   box-sizing: border-box;
+   color: #fff;
+   cursor: pointer;
+   display: flex;
+   font-weight: 800;
+   gap: .5em;
+   justify-content: center;
+   min-width: 4em;
+   padding: 0 1.1em;
+   transition: background-color .12s, color .12s, box-shadow .12s;
+   white-space: nowrap
+ }
```

#### 333. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2249-L2251` → after: `L9736-L9740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9736-L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9736-L9740) · [Before (L2249-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2249-L2251)

```diff
-   to {
-     opacity: 1;
-     transform: scale(1)
+ @media(hover:hover) {
+   .MenuPageTabs .MenuPageTabsRow .MenuPageTab:hover {
+     background-color: #394980;
+     box-shadow: inset 0 -.2rem 0 #b3820e;
+     color: #fff
```

#### 334. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2255-L2259` → after: `L9744-L9748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9744-L9748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9744-L9748) · [Before (L2255-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2255-L2259)

```diff
- @keyframes fadeInScaleUpNoOversize {
-   0% {
-     opacity: 0;
-     transform: scale(.8)
-   }
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab.pad-focused {
+   background-color: #394980;
+   box-shadow: inset 0 -.2rem 0 #b3820e;
+   color: #fff
+ }
```

#### 335. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2261-L2263` → after: `L9750-L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9750-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9750-L9754) · [Before (L2261-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2261-L2263)

```diff
-   to {
-     opacity: 1;
-     transform: scale(1)
+ @media(hover:none) {
+   .MenuPageTabs .MenuPageTabsRow .MenuPageTab:active {
+     background-color: #394980;
+     box-shadow: inset 0 -.2rem 0 #b3820e;
+     color: #fff
```

#### 336. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2267-L2269` → after: `L9758-L9828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9758-L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9758-L9828) · [Before (L2267-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2267-L2269)

```diff
- @keyframes shake {
-   0% {
-     rotate: 3deg
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab.MenuPageTabOpen {
+   background-color: #3c4b68;
+   box-shadow: inset 0 -.3rem 0 #ffb914;
+   color: #ffb914;
+   cursor: default
+ }
+ 
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab:active,
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab[data-pressing] {
+   background-color: #2d384e;
+   box-shadow: inset 0 -.3rem 0 #ffb914;
+   color: #ffb914;
+   transition: none
+ }
+ 
+ .MenuPageTabs .MenuPageTabsRow .MenuPageTab.MenuPageTabJoined {
+ ... (55 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2272-L2273` → after: `L9831-L9832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9831-L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9831-L9832) · [Before (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2272-L2273)

```diff
-   5% {
-     rotate: -2deg
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageLeave .ButtonBody {
+     padding-inline: .8rem
```

#### 338. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2276-L2277` → after: `L9835-L9836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9835-L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9835-L9836) · [Before (L2276-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2276-L2277)

```diff
-   10% {
-     rotate: 2deg
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuBarWallet {
+     padding: 0 .4rem
```

#### 339. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2280-L2281` → after: `L9839-L9840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9839-L9840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9839-L9840) · [Before (L2280-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2280-L2281)

```diff
-   15% {
-     rotate: -3deg
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuBarWallet .StoreWalletPlusContainer {
+     display: none
```

#### 340. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2284-L2285` → after: `L9843-L9845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9843-L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9843-L9845) · [Before (L2284-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2284-L2285)

```diff
-   20% {
-     rotate: 0deg
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs {
+     flex: 0 1 auto;
+     min-width: 0
```

#### 341. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2289-L2291` → after: `L9848-L9849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9848-L9849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9848-L9849) · [Before (L2289-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2289-L2291)

```diff
- @keyframes loadingShimmer {
-   0% {
-     transform: translateX(-66.6666666667%)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs .MenuBarTabsDropdown .BloxdDropdownControl .MenuBarTab>:not(.MenuBarTabLabel) {
+     display: none
```

#### 342. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2294-L2295` → after: `L9852-L9855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9852-L9855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9852-L9855) · [Before (L2294-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2294-L2295)

```diff
-   to {
-     transform: none
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs .MenuBarTabsDropdown .BloxdDropdownControl,
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageTabsDropdownControl {
+     height: max(4rem, 48px);
+     padding: 0 calc(16px + .4em) 0 .6em
```

#### 343. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2299-L2302` → after: `L9858-L9860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9858-L9860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9858-L9860) · [Before (L2299-L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2299-L2302)

```diff
- @keyframes topRightStackIn {
-   0% {
-     opacity: 0;
-     transform: translateX(1.5rem)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .EverythingMenuBarTabs .MenuBarTabsDropdown .BloxdDropdownControl .Dropdown-arrow,
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageTabsDropdownControl .Dropdown-arrow {
+     right: 6px
```

#### 344. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2305-L2307` → after: `L9863-L9876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9863-L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9863-L9876) · [Before (L2305-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2305-L2307)

```diff
-   to {
-     opacity: 1;
-     transform: translateX(0)
+   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs .MenuPageTabsDropdown:has(+.EverythingMenuBarTabs:not(:empty)) {
+     flex-shrink: 0
+   }
+ 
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
```

#### 345. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2311-L2312` → after: `L9880-L9881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9880-L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9880-L9881) · [Before (L2311-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2311-L2312)

```diff
- .SeasonPassTrack {
-   --seasonPassFinalColumnWidth: calc(var(--seasonPassColumnWidth)*1.35 + 1.5rem)
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs[data-page-tabs=dropdown] .EverythingMenuBarControls {
+   flex-grow: 0
```

#### 346. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2315-L2316` → after: `L9884-L9893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9884-L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9884-L9893) · [Before (L2315-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2315-L2316)

```diff
- .SeasonPassTrack .SeasonPassTrackScroller {
-   scroll-padding-right: var(--seasonPassFinalColumnWidth)
+ .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarWithPageTabs:not([data-page-tabs=full]) .MenuPageLeave .LeaveLobbyText {
+   border: 0;
+   clip-path: inset(50%);
+   height: 1px;
+   margin: -1px;
+   overflow: hidden;
+   padding: 0;
+   position: absolute;
+   white-space: nowrap;
+   width: 1px
```

#### 347. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2319-L2323` → after: `L9896-L9900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9896-L9900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9896-L9900) · [Before (L2319-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2319-L2323)

```diff
- @media(max-width:700px)and (orientation:portrait) {
-   .SeasonPassTrack .SeasonPassTrackScroller {
-     scroll-padding-bottom: 11rem;
-     scroll-padding-right: 0
-   }
+ .MenuPageTabsDropdown {
+   display: none;
+   flex: 0 1 auto;
+   font-size: 1.2rem;
+   min-width: 0
```

#### 348. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2326-L2331` → after: `L9903-L9904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9903-L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9903-L9904) · [Before (L2326-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2326-L2331)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal {
-   pointer-events: none;
-   position: sticky;
-   right: 0;
-   width: var(--seasonPassFinalColumnWidth);
-   z-index: 4
+ [data-page-tabs=dropdown] .MenuPageTabsDropdown {
+   display: flex
```

#### 349. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2334-L2336` → after: `L9907-L9908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9907-L9908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9907-L9908) · [Before (L2334-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2334-L2336)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile,
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode {
-   pointer-events: auto
+ .MenuPageTabsDropdown .Dropdown-root {
+   min-width: 0
```

#### 350. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2339-L2347` → after: `L9911-L9917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9911-L9917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9911-L9917) · [Before (L2339-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2339-L2347)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before {
-   background: linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
-   content: "";
-   inset: 0;
-   -webkit-mask: linear-gradient(90deg, transparent, #000 1.5rem);
-   mask: linear-gradient(90deg, transparent, #000 1.5rem);
-   pointer-events: none;
-   position: absolute;
-   z-index: -1
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl {
+   align-items: center;
+   box-sizing: border-box;
+   color: #ffb914;
+   display: flex;
+   font-weight: 800;
+   overflow: visible
```

#### 351. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2350-L2354` → after: `L9920-L9922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9920-L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9920-L9922) · [Before (L2350-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2350-L2354)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot {
-   isolation: isolate;
-   padding-left: 1.5rem;
-   padding-right: 1.5rem;
-   position: relative
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl,
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl:hover {
+   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), inset 0 -.3rem 0 #ffb914
```

#### 352. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2357-L2369` → after: `L9925-L9927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9925-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9925-L9927) · [Before (L2357-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2357-L2369)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot:before {
-   aspect-ratio: 1;
-   background: repeating-conic-gradient(rgba(255, 206, 91, .3) 0 9deg, transparent 9deg 22deg);
-   content: "";
-   left: 50%;
-   -webkit-mask: radial-gradient(circle closest-side, #000 25%, transparent);
-   mask: radial-gradient(circle closest-side, #000 25%, transparent);
-   pointer-events: none;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 110%;
-   z-index: -1
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl .Dropdown-placeholder {
+   min-width: 0;
+   width: auto
```

#### 353. `bundles/preprod.bloxd.io/chunks/css/258.css` (Changed code · before: `L2372-L2374` → after: `L9930-L9945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82R9930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b48867733d952705dc06b34ec1e397b5793c1e66b835734303a0faf21046b82) · [After (L9930-L9945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/css/258.css#L9930-L9945) · [Before (L2372-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/css/258.css#L2372-L2374)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large {
-   --tileFrame: inset 0 0.4rem 0 hsla(0, 0%, 96%, .1);
-   --boxEdgeColour: #ffce5b
+ @media(pointer:coarse) {
+   .MenuPageTabsDropdown .MenuPageTabsDropdownControl:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
+ }
+ 
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl .Dropdown-placeholder {
+   align-items: center;
+   display: flex;
+   gap: .5em
+ }
+ 
+ .MenuPageTabsDropdown .MenuPageTabsDropdownControl .MenuPageTabsDropdownCurrent {
+   display: contents
```
