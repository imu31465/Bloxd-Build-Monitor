# Changed — Bundle Modifications Report (Part 001 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `1 / 77` (**332** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/142.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/142.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L1` → after: `L1-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L1-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L1-L17) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L1)

```diff
- .ShaderPackCategory .ShaderPackIntro {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   min-height: 0
+ }
+ 
+ .SchematicList {
+   box-sizing: border-box;
+   display: flex;
+   flex-wrap: wrap;
+   justify-content: flex-start;
+   row-gap: .5rem;
+   width: 100%
+ }
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L3-L15` → after: `L19-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L19-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L19-L33) · [Before (L3-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L3-L15)

```diff
-   font-size: 1.1rem;
-   margin-bottom: .5rem
- }
- 
- .ShaderPackCategory .ShaderPackChoices {
-   margin-bottom: .75rem;
-   width: 100%
- }
- 
- .ShaderPackCategory .ShaderPackChoices .SegmentedToggleOption {
-   align-items: center;
-   display: flex;
-   flex: 1 1;
+   font-size: 1rem;
+   margin: 2rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
+   display: flex;
+   gap: .5rem;
+   max-height: 75vh;
+   max-width: 55rem;
+   min-width: 40rem;
+   text-align: left
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
+   display: flex;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L17-L32` → after: `L35-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L35-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L35-L110) · [Before (L17-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L17-L32)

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
-   font-size: .95rem;
-   max-width: 100%;
+   gap: .5rem;
+   overflow-y: auto
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   font-weight: 700;
+   margin: 1rem 0 0
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
+   display: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L34-L66` → after: `L112-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L112-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L112-L190) · [Before (L34-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L34-L66)

```diff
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
-   color: #ffb914;
-   text-decoration: underline
- ... (17 more removed lines; see GitHub link above)
+   position: relative
+ }
+ 
+ @media(hover:hover) {
+   .TexturePackList .TexturePack:hover {
+     --boxEdgeColour: rgba(255, 185, 20, .5)
+   }
+ }
+ 
+ .TexturePackList .TexturePack.pad-focused {
+   --boxEdgeColour: rgba(255, 185, 20, .5)
+ }
+ 
+ @media(hover:none) {
+   .TexturePackList .TexturePack:active {
+     --boxEdgeColour: rgba(255, 185, 20, .5)
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L75-L79` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L198-L199) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L75-L79)

```diff
- .ShaderPackCategory .ShaderPackCategoryHelp {
-   margin: 0
- }
- 
- .ShaderPackCategory .ShaderPackSummary {
+ .CustomTexturePackContainer .CustomTextureFolderUpload {
+   align-items: center;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L243` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L204) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L243)

```diff
-   min-height: 12rem;
+   min-height: 8rem;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L247-L255` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L208) · [Before (L247-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L247-L255)

```diff
- .ShaderPackDropZone,
- .ShaderPackDropZone .ShaderPackDropZoneBody {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem
- }
- 
- .ShaderPackDropZone .ShaderPackDropZoneIcon {
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L262` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L215-L220) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L262)

```diff
- .ShaderPackDropZone .ShaderPackDropZoneInstructions {
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon.Active {
+   color: #5899f1;
+   opacity: 1
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L268-L279` → after: `L226-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L226-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L226-L239) · [Before (L268-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L268-L279)

```diff
- .ShaderPackDropZone .ShaderPackDropZoneFooter {
-   color: #d2d2d2;
-   font-size: 1.1rem;
-   text-align: center
- }
- 
- .ShaderPackDropZone.ActiveDrag .ShaderPackDropZoneIcon {
-   opacity: 1
- }
- 
- .ShaderPackDropZone.Disabled {
-   border-color: rgba(255, 185, 20, .5);
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
+   color: #fff
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
+   opacity: 1
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
+   color: #fff
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload.Disabled {
+   opacity: .5;
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L283-L291` → after: `L243-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L243-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L243-L360) · [Before (L283-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L283-L291)

```diff
- .ShaderPackDropZone.Disabled .ShaderPackDropZoneBody {
-   opacity: .5
- }
- 
- .ShaderPackDropZone.Disabled .ShaderPackDropZoneFooter {
-   pointer-events: auto
- }
- 
- .ShaderPackDiagnostics {
+ .PackPickButtons {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem;
+   justify-content: center
+ }
+ 
+ @keyframes rainbowShimmer {
+   0% {
+     transform: translateX(0)
+   }
+ 
+   to {
+     transform: translateX(88.88889%)
+   }
+ }
+ ... (102 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L295-L311` → after: `L479-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L479-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/142.css#L479-L544) · [Before (L295-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/142.css#L295-L311)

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
- ... (1 more removed lines; see GitHub link above)
+   font-weight: 700;
+   height: 1rem;
+   margin-top: .1rem;
+   text-shadow: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer {
+   align-items: center;
+   display: flex;
+   margin-left: 1px;
+   margin-top: 1.5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer .SchematicPopupSubtitle {
+   font-size: 1.35rem;
+   margin-left: 1rem;
+ ... (50 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/145.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/145.css` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e)

#### 1. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L100-L107` → after: `L12179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12179) · [Before (L100-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L100-L107)

```diff
- .StudioLayout {
-   align-items: stretch;
-   animation-duration: .3s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
-   background: #1d2540;
-   box-sizing: border-box;
+ .LobbyLeaderboardPage {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L109-L116` → after: `L12181-L12183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12181-L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12181-L12183) · [Before (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L109-L116)

```diff
-   flex-direction: row;
-   height: 100vh;
-   height: 100dvh;
-   isolation: isolate;
-   position: relative;
-   width: 100vw;
-   width: 100dvw;
-   z-index: 1
+   flex: 1 1;
+   flex-direction: column;
+   min-height: 0
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L119-L125` → after: `L12186-L12198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12186-L12198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12186-L12198) · [Before (L119-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L119-L125)

```diff
- .StudioLayout .StudioLayoutRight {
-   background: #222c4d;
-   display: flex;
-   flex: 1 0;
-   flex-direction: column;
-   min-width: 0;
-   padding-left: var(--notchLeft)
+ .LobbyLeaderboardPage .LobbyLeaderboard {
+   align-items: flex-start;
+   border-left: var(--menuBleed-left, 0) solid transparent;
+   border-right: var(--menuBleed-right, 0) solid transparent;
+   flex: 1 1 auto;
+   margin-bottom: calc(var(--menuBleed-bottom, 0px)*-1);
+   margin-left: calc(var(--menuBleed-left, 0px)*-1);
+   margin-right: calc(var(--menuBleed-right, 0px)*-1);
+   min-height: 0;
+   overflow: auto;
+   padding-bottom: var(--menuBleed-bottom, 0);
+   scroll-padding-bottom: var(--menuBleed-bottom, 0);
+   scroll-padding-top: 3rem
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L128-L129` → after: `L12201-L12213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12201-L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12201-L12213) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L128-L129)

```diff
- .StudioLayout .StudioLayoutRight .StudioTop {
-   box-sizing: border-box;
+ .LobbyLeaderboardPage .LobbyLeaderboard table {
+   border-collapse: separate;
+   border-spacing: 0
+ }
+ 
+ .LobbyLeaderboardPage .LobbyLeaderboard thead th {
+   position: sticky;
+   top: 0;
+   z-index: 3
+ }
+ 
+ .LobbyLeaderboard {
+   background-color: #2e3a66;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L131-L133` → after: `L12215-L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12215-L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12215-L12217) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L131-L133)

```diff
-   flex-direction: column;
-   gap: 1rem;
-   padding: 1rem;
+   flex: none;
+   font-size: 1.25rem;
+   overflow-x: auto;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L137-L142` → after: `L12221-L12246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12221-L12246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12221-L12246) · [Before (L137-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L137-L142)

```diff
- .StudioLayout .StudioLayoutRight .StudioTop .StudioNav {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   font-size: 1.6rem;
-   gap: 1rem 2rem
+ .LobbyManage .LobbyLeaderboard {
+   --boxEdgeWidth: 2px;
+   --boxRimWidth: 0.25rem;
+   --boxStripDepth: calc(0.4rem - 2px);
+   --boxLift: 0.25rem;
+   --boxSink: min(0.25rem, var(--boxStripDepth));
+   --boxEdgeColour: #101010;
+   --boxRimColour: hsla(0, 0%, 96%, .12);
+   --boxStripColour: #1d2540;
+   --boxOffset: 0px;
+   --boxStripOffset: initial;
+   --boxArt: none;
+   --boxArtOrigin: padding-box;
+   --boxArtPosition: 0 0;
+   --boxArtSize: auto;
+   --boxArtRepeat: repeat;
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L145-L146` → after: `L12249-L12251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12249-L12251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12249-L12251) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L145-L146)

```diff
- .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
-   white-space: nowrap
+ .LobbyLeaderboard::-webkit-scrollbar {
+   height: 1.5vmin;
+   max-height: 12px
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L149-L154` → after: `L12254-L12257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12254-L12257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12254-L12257) · [Before (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L149-L154)

```diff
- @media(pointer:coarse) {
-   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .LobbyLeaderboard table {
+   flex: none;
+   min-width: 100%;
+   width: max-content
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L157-L161` → after: `L12260-L12270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12260-L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12260-L12270) · [Before (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L157-L161)

```diff
- .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs {
-   display: flex;
-   flex-wrap: wrap;
-   gap: 1rem;
-   justify-content: center;
+ .LobbyLeaderboard table thead th {
+   background-color: #394980;
+   color: #ffce5b;
+   font-size: 1rem;
+   font-weight: 700;
+   letter-spacing: .06em;
+   padding: .55rem 1rem;
+   text-transform: uppercase
+ }
+ 
+ .LobbyLeaderboard table thead th .LobbyLeaderboardHeaderText {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L163` → after: `L12272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12272) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L163)

```diff
-   min-width: 0
+   max-width: 12.5em
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L166-L167` → after: `L12275-L12281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12275-L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12275-L12281) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L166-L167)

```diff
- .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .SecondaryButton {
-   white-space: nowrap
+ .LobbyLeaderboard table thead th .LobbyLeaderboardHeaderText.LobbyLeaderboardNameColumn {
+   margin: 0;
+   text-align: left
+ }
+ 
+ .LobbyLeaderboard table tbody tr {
+   position: relative
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L171-L174` → after: `L12285-L12286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12285-L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12285-L12286) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L171-L174)

```diff
-   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .SecondaryButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
+   .LobbyLeaderboard table tbody tr {
+     height: 44px
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L178-L179` → after: `L12290-L12291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12290-L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12290-L12291) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L178-L179)

```diff
- .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab.ActiveSecondaryButton .StudioMonetiseTabLabel {
-   -webkit-text-fill-color: #ffb914
+ .LobbyLeaderboard table tbody tr:nth-of-type(2n) {
+   background-color: rgba(57, 73, 128, .4)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L182-L183` → after: `L12294-L12295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12294-L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12294-L12295) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L182-L183)

```diff
- .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer {
-   -webkit-text-fill-color: transparent
+ .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow) {
+   cursor: pointer
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L186-L192` → after: `L12298-L12300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12298-L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12298-L12300) · [Before (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L186-L192)

```diff
- @supports(-webkit-mask-clip:text) {
-   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer {
-     -webkit-mask-clip: text;
-     -webkit-mask-image: linear-gradient(#000, #000);
-     min-width: min-content;
-     overflow: hidden;
-     position: relative
+ @media(hover:hover) {
+   .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow):hover {
+     background-color: rgba(57, 73, 128, .6)
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L195-L205` → after: `L12304-L12305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12304-L12305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12304-L12305) · [Before (L195-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L195-L205)

```diff
-   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer:before {
-     animation: rainbowShimmer 6s linear infinite;
-     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/22.22222% 100%;
-     bottom: 0;
-     content: "";
-     left: -800%;
-     pointer-events: none;
-     position: absolute;
-     top: 0;
-     width: 900%
-   }
+ .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow).pad-focused {
+   background-color: rgba(57, 73, 128, .6)
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L208-L213` → after: `L12308-L12310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12308-L12310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12308-L12310) · [Before (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L208-L213)

```diff
- @supports not (-webkit-mask-clip:text) {
-   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer {
-     animation: rainbowShimmerPosition 1.5s linear infinite;
-     background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/200% 100%;
-     background-clip: text;
-     -webkit-background-clip: text
+ @media(hover:none) {
+   .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow):active {
+     background-color: rgba(57, 73, 128, .6)
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L217-L221` → after: `L12314-L12322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12314-L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12314-L12322) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L217-L221)

```diff
- .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer[data-off-screen],
- .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer[data-off-screen]:before,
- html[data-app-covered] .WholeAppWrapper .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer,
- html[data-app-covered] .WholeAppWrapper .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .StudioMonetiseTab .StudioMonetiseTabLabelShimmer:before {
-   animation-play-state: paused
+ .LobbyLeaderboard table tbody tr.LobbyLeaderboardOwnRow td:first-child:before {
+   background-color: #ffb914;
+   bottom: 0;
+   content: "";
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: .3rem;
+   z-index: 2
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L224-L232` → after: `L12325-L12328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12325-L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12325-L12328) · [Before (L224-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L224-L232)

```diff
- @media(min-width:1401px) {
-   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav {
-     display: grid;
-     grid-template-columns: 1fr auto 1fr
-   }
- 
-   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
-     justify-self: start
-   }
+ .LobbyLeaderboard table tbody tr td {
+   font-size: 1.4rem;
+   padding: .3rem 1rem;
+   position: relative
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L235` → after: `L12331-L12332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12331-L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12331-L12332) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L235)

```diff
- .StudioLayout .StudioLayoutRight .StudioBottom {
+ .LobbyLeaderboard table tbody tr td .PlayerPfpAndName {
+   align-items: center;
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L237-L239` → after: `L12334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12334) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L237-L239)

```diff
-   flex: 1 0;
-   min-height: 0;
-   width: 100%
+   gap: .5em
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L242-L246` → after: `L12337-L12338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12337-L12338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12337-L12338) · [Before (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L242-L246)

```diff
- .StudioLayout .StudioLayoutRight .StudioBottom .StudioContent {
-   flex: 1 0;
-   overflow: auto;
-   padding: 2rem 2rem 0;
-   scrollbar-gutter: stable
+ .LobbyLeaderboard table tbody tr td.LobbyLeaderboardNameColumn {
+   overflow: hidden
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L249-L255` → after: `L12341-L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12341-L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12341-L12357) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L249-L255)

```diff
- .StudioLayout .StudioLayoutRight .StudioBottom .StudioCentredMessage {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.5rem;
-   gap: 1rem;
-   justify-content: center;
+ .LobbyLeaderboard table tbody tr td.LobbyLeaderboardNameColumn .LobbyLeaderboardValueText {
+   margin: 0;
+   text-align: left
+ }
+ 
+ .LobbyLeaderboard table tbody tr td+td {
+   border-left: .1rem solid hsla(0, 0%, 96%, .1)
+ }
+ 
+ .LobbyLeaderboard table tbody tr td.LobbyLeaderboardValueHighlighted .LobbyLeaderboardValueText {
+   color: #ffce5b
+ }
+ 
+ .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueText {
+   margin: 0 auto;
+   max-width: 24em;
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L257` → after: `L12359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12359) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L257)

```diff
-   width: 100%
+   z-index: 2
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L260-L261` → after: `L12362-L12373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR12362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L12362-L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/145.css#L12362-L12373) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/145.css#L260-L261)

```diff
- .StudioLayout:has(.StudioLayoutLeft) .StudioLayoutRight {
-   padding-left: 0
+ .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueBg {
+   height: 100%;
+   left: 0;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: 1
+ }
+ 
+ .Table {
+   border-collapse: collapse;
+   width: 100%
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/146.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/146.css` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593)

#### 1. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L1-L2` → after: `L1-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1-L6) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L1-L2)

```diff
- .StudioPage {
-   display: flex;
+ .Table {
+   border-collapse: collapse;
+   width: 100%
+ }
+ 
+ .MatchStat {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L4-L13` → after: `L8-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L8-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L8-L76) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L4-L13)

```diff
-   gap: 1.5rem;
-   margin: 0 auto;
-   max-width: 100rem;
-   padding-bottom: 4rem
- }
- 
- .StudioPage .StudioPageHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
+   padding: .35rem .5rem
+ }
+ 
+ .MatchStat,
+ .MatchStat b {
+   align-items: center;
+   display: flex
+ }
+ 
+ .MatchStat b {
+   gap: .3rem
+ }
+ 
+ .MatchStat b.Gold {
+   color: #ffb914
+ }
+ ... (53 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L18` → after: `L178-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L178-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L178-L513) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L18)

```diff
- .StudioPage .StudioPageHeader .StudioPageTitle {
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th .MatchBoardTeam b {
+   font-size: 1.3em
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th .MatchBoardTeam .MatchBoardYou {
+   color: #d2d2d2
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable.Team thead th {
+   background: color-mix(in srgb, var(--team) 55%, #171d33)
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable tbody tr:nth-of-type(2n) {
+   background: rgba(57, 73, 128, .4)
+ }
+ 
+ ... (320 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L20-L24` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L515) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L20-L24)

```diff
-   margin: 0
- }
- 
- .StudioPageLoader {
-   display: flex;
+   height: 100%;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L26-L58` → after: `L517-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L517-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L517-L531) · [Before (L26-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L26-L58)

```diff
-   padding: 4rem 0
- }
- 
- .StudioPageMessage {
-   color: #d2d2d2;
-   font-size: max(1.2rem, 13px);
-   padding: 4rem 0;
-   text-align: center
- }
- 
- .StudioPage.StudioMonetise {
-   max-width: 62rem
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding {
-   display: flex;
- ... (17 more removed lines; see GitHub link above)
+   left: 0;
+   top: 0;
+   width: 100%;
+   z-index: 1
+ }
+ 
+ .SchematicImageContainer .LogoLoaderOuter {
+   border-color: #a4a4a4 #f6f6f6 #f6f6f6
+ }
+ 
+ .SchematicImageContainer .SchematicImage {
+   background-position: 50%;
+   background-repeat: no-repeat;
+   background-size: cover;
+   height: 100%;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L61-L100` → after: `L534-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L534-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L534-L586) · [Before (L61-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L61-L100)

```diff
-   right: 0;
-   top: 0
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseHero {
-   align-items: center;
-   display: flex;
-   gap: .6rem;
-   justify-content: center
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseHero .StudioMonetiseHeroIcon {
-   display: flex;
-   font-size: max(2.4rem, 24px)
- }
- 
- ... (24 more removed lines; see GitHub link above)
+   top: 0;
+   width: 100%
+ }
+ 
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
+ }
+ 
+ .SchematicImageContainer .SchematicImageError {
+   color: #d2d2d2;
+   opacity: .4
+ }
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L102-L223` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L588-L593) · [Before (L102-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L102-L223)

```diff
-   padding: 0
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetisePerks .StudioMonetisePerk {
-   grid-gap: .3rem 1rem;
-   align-items: center;
-   display: grid;
-   gap: .3rem 1rem;
-   grid-template-areas: "icon title" "icon body";
-   grid-template-columns: auto 1fr;
-   padding: .9rem 1rem
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetisePerks .StudioMonetisePerk .StudioMonetisePerkIcon {
-   align-items: center;
-   display: flex;
- ... (106 more removed lines; see GitHub link above)
+   padding: .2em .55em;
+   position: relative;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   white-space: nowrap
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L227-L322` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L597) · [Before (L227-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L227-L322)

```diff
-   .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseRequirementList .StudioMonetiseRequirement .StudioMonetiseFix {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseRequirementList .StudioMonetiseRequirement.StudioMonetiseRequirementMet .StudioMonetiseRequirementIcon {
-   background-color: #0c532c;
-   color: #1dd06d
- }
- 
- .StudioMonetise .StudioMonetiseOnboarding .StudioMonetiseAcceptRow {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
- ... (80 more removed lines; see GitHub link above)
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:before {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L329-L337` → after: `L604-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L604-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L604-L686) · [Before (L329-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L329-L337)

```diff
- .StudioMonetiseLink.StudioMonetiseArrowLink {
-   align-items: center;
-   align-self: flex-start;
-   display: inline-flex;
-   font-size: max(1.05rem, 12px);
-   gap: .4rem
- }
- 
- .StudioMonetise .StudioMonetiseGames {
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:disabled {
+   cursor: default;
+   opacity: .7
+ }
+ 
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:hover {
+     background: #171d33
+   }
+ }
+ 
+ .MapVoteStrip .MapVoteHeader .MapAddHeaderButton.pad-focused {
+   background: #171d33
+ }
+ 
+ @media(hover:none) {
+ ... (67 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L341-L354` → after: `L1354-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1354-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1354-L1384) · [Before (L341-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L341-L354)

```diff
-   list-style: none;
-   margin: 0;
-   padding: 0
- }
- 
- .StudioMonetise .StudioMonetiseGames .StudioMonetiseGame {
-   align-items: center;
-   background-color: #3c4b68;
-   border: 1px solid #101010;
-   color: #fff;
-   display: flex;
-   gap: 1rem;
-   justify-content: space-between;
-   padding: .9rem 1.1rem
+   margin: 0 0 var(--over-keys-lift, 0);
+   padding: .35rem .8rem;
+   pointer-events: auto;
+   position: relative
+ }
+ 
+ @media(pointer:coarse) {
+   .MapVoteChip:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
+ }
+ 
+ .MapVoteChip .MapVoteChipLabel {
+   color: #d2d2d2;
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L358-L364` → after: `L1388-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1388-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1388-L1394) · [Before (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L358-L364)

```diff
-   .StudioMonetise .StudioMonetiseGames .StudioMonetiseGame:hover {
-     background-color: #394980
-   }
- }
- 
- .StudioMonetise .StudioMonetiseGames .StudioMonetiseGame.pad-focused {
-   background-color: #394980
+   .MapVoteChip:hover {
+     --boxBackground: #394980
+   }
+ }
+ 
+ .MapVoteChip.pad-focused {
+   --boxBackground: #394980
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L368-L373` → after: `L1398-L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1398-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1398-L1411) · [Before (L368-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L368-L373)

```diff
-   .StudioMonetise .StudioMonetiseGames .StudioMonetiseGame:active {
-     background-color: #394980
-   }
- }
- 
- .StudioMonetise .StudioMonetiseGames .StudioMonetiseGame .StudioMonetiseGameText {
+   .MapVoteChip:active {
+     --boxBackground: #394980
+   }
+ }
+ 
+ .ClientGameOverHotbar {
+   height: 0;
+   pointer-events: none;
+   position: relative;
+   width: 0
+ }
+ 
+ .ClientGameCentreSlot {
+   align-items: center;
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L376-L505` → after: `L1414-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1414-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1414-L1475) · [Before (L376-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L376-L505)

```diff
-   gap: .3rem;
-   min-width: 0
- }
- 
- .StudioMonetise .StudioMonetiseGames .StudioMonetiseGame .StudioMonetiseGameTitle {
-   font-size: max(1.25rem, 14px);
-   font-weight: 800;
-   overflow-wrap: anywhere
- }
- 
- .StudioMonetise .StudioMonetiseGames .StudioMonetiseGame .StudioMonetiseGameCounts {
-   color: #d2d2d2;
-   display: flex;
-   flex-wrap: wrap;
-   font-size: max(1.05rem, 12px);
-   gap: .3rem .8rem
- ... (114 more removed lines; see GitHub link above)
+   gap: .5rem;
+   pointer-events: none;
+   transform: translateX(-50%)
+ }
+ 
+ .ClientGameCentreSlot.OverHotbar {
+   bottom: 1rem;
+   left: 0;
+   position: absolute
+ }
+ 
+ .ClientGameCentreSlot.AboveCrosshair,
+ .ClientGameCentreSlot.BelowCrosshair {
+   left: 50%;
+   position: fixed;
+   z-index: 2
+ ... (46 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L607` → after: `L1577-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1577-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1577-L1579) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L607)

```diff
- .StudioMonetise .StudioMonetiseSection .CreatorProductRows {
+ .MatchDeathCard {
+   --team: #f39898;
+   --cardWidth: 36rem;
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L611-L617` → after: `L1584-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1584-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1584-L1628) · [Before (L611-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L611-L617)

```diff
-   list-style: none;
-   margin: 0;
-   padding: 0
- }
- 
- .StudioMonetise .StudioMonetiseSection .CreatorProductRow {
-   container-type: inline-size;
+   text-align: left;
+   width: min(var(--cardWidth), 90vw)
+ }
+ 
+ @media(min-width:926px) {
+   .MatchDeathCard {
+     width: clamp(22rem, 100vw - 2*(300px + 2rem) - 2rem - 8px, var(--cardWidth))
+   }
+ }
+ 
+ .MatchDeathCard .MatchDeathKiller {
+   grid-gap: .9em;
+   align-items: center;
+   display: grid;
+   gap: .9em;
+   grid-template-columns: auto minmax(0, 1fr) auto;
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L620-L690` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1631) · [Before (L620-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L620-L690)

```diff
-   gap: .6rem;
-   padding: .8rem 1rem
- }
- 
- .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductBadges {
-   display: inline-flex;
-   flex-wrap: wrap;
-   gap: .35rem
- }
- 
- .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductBadges .CreatorProductBadge {
-   background-color: #394980;
-   color: #d2d2d2;
-   font-size: max(.95rem, 11px);
-   font-weight: 800;
-   padding: .15rem .6rem;
- ... (55 more removed lines; see GitHub link above)
+   gap: .15em;
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L694-L696` → after: `L1635-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1635-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1635-L1644) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L694-L696)

```diff
- .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowText .CreatorProductRowName {
-   font-size: max(1.25rem, 14px);
-   font-weight: 800;
+ .MatchDeathCard .MatchDeathWho .MatchDeathEyebrow {
+   color: #f39898;
+   font-size: .8em;
+   letter-spacing: .1em;
+   text-transform: uppercase
+ }
+ 
+ .MatchDeathCard .MatchDeathWho .MatchDeathName {
+   color: var(--teamText, var(--team));
+   font-size: 1.7em;
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L702-L704` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1650-L1651) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L702-L704)

```diff
- .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowText .CreatorProductRowDescription {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
+ .MatchDeathCard .MatchDeathWho .MatchDeathDetail {
+   align-items: center;
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/146.css` (Changed code · before: `L706-L893` → after: `L1653-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-19c79f535dfc3da5f904aff1f888e270125c46f958da27313b4b960d7d3e0593) · [After (L1653-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/146.css#L1653-L1656) · [Before (L706-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/146.css#L706-L893)

```diff
-   display: -webkit-box;
-   font-size: max(1.05rem, 12px);
-   margin-top: .2rem;
-   overflow-wrap: anywhere;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
- }
- 
- .StudioMonetise .StudioMonetiseSection .CreatorProductRow .CreatorProductRowText .CreatorProductRowSku {
-   color: #adadad;
-   font-family: monospace;
-   font-size: max(1rem, 11px);
-   margin-top: .2rem;
- ... (172 more removed lines; see GitHub link above)
+   display: flex;
+   font-size: .95em;
+   gap: .4em
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/147.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/147.css` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L1-L13` → after: `L1-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L1-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L1-L23) · [Before (L1-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L1-L13)

```diff
- .StudioPage {
-   display: flex;
-   flex-direction: column;
-   gap: 1.5rem;
-   margin: 0 auto;
-   max-width: 100rem;
-   padding-bottom: 4rem
- }
- 
- .StudioPage .StudioPageHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
+ .SchematicPage {
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   position: relative;
+   width: 100%
+ }
+ 
+ .SchematicPage>* {
+   flex-shrink: 0
+ }
+ 
+ .SchematicPage.SchematicPagePopupVariant {
+   height: 70rem;
+   overflow-x: hidden;
+   overflow-y: auto
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L15-L29` → after: `L25-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L25-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L25-L59) · [Before (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L15-L29)

```diff
-   justify-content: space-between
- }
- 
- .StudioPage .StudioPageHeader .StudioPageTitle {
-   font-size: 2rem;
-   margin: 0
- }
- 
- .StudioPageLoader {
-   display: flex;
-   justify-content: center;
-   padding: 4rem 0
- }
- 
- .StudioPageMessage {
+   padding-bottom: 1rem;
+   width: 100%
+ }
+ 
+ .SchematicPage .SchematicPageBody>* {
+   flex-shrink: 0
+ }
+ 
+ .SchematicPage .BackButton {
+   font-size: 1.5rem
+ }
+ 
+ .SchematicPage .PublishingPolicyLink {
+   align-self: flex-start
+ }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L31-L42` → after: `L61-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L61-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L61-L122) · [Before (L31-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L31-L42)

```diff
-   font-size: max(1.2rem, 13px);
-   padding: 4rem 0;
-   text-align: center
- }
- 
- .StudioGameList .StudioPageHeader .GoldButton .ButtonBody {
-   font-size: 1rem
- }
- 
- .StudioGameList .StudioGameListStatusChip {
-   background-color: #394980;
-   color: #d2d2d2;
+   font-size: 1.2rem;
+   font-weight: 600;
+   height: 4rem;
+   max-height: 4rem;
+   max-width: 100%;
+   min-height: 4rem;
+   min-width: 100%;
+   width: 100%
+ }
+ 
+ .SchematicPage .SchematicPageFooter {
+   align-items: center;
+   background-color: #2e3a66;
+   bottom: 0;
+   box-sizing: border-box;
+   display: flex;
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L44-L76` → after: `L124-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L124-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L124-L138) · [Before (L44-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L44-L76)

```diff
-   font-size: .85em;
-   font-weight: 800;
-   padding: .15rem .6rem;
-   white-space: nowrap
- }
- 
- .StudioGameList .StudioGameListStatusChip.StudioGameListStatusChipPublished {
-   background-color: rgba(29, 208, 109, .15);
-   color: #1dd06d
- }
- 
- .StudioGameList .StudioGameListStatusChip.StudioGameListStatusChipTakenDown {
-   background-color: hsla(0, 79%, 68%, .15);
-   color: #f39898
- }
- 
- ... (17 more removed lines; see GitHub link above)
+   flex-shrink: 0
+ }
+ 
+ .SchematicPage .SaveChangesButton .SaveChangesButtonBodyHidden {
+   visibility: hidden
+ }
+ 
+ .SchematicPage .SaveChangesButton .LogoLoader {
+   left: 50%;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%)
+ }
+ 
+ .BloxdForm .SectionTitle {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L80-L92` → after: `L384-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L384-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L384-L425) · [Before (L80-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L80-L92)

```diff
-   margin: 1rem 0 0
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
-   display: none
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
-   --boxEdgeColour: #2e3a66;
-   border-width: 2px;
-   box-sizing: border-box;
-   overflow-y: auto;
-   padding: .5rem;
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
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L96-L99` → after: `L429-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L429-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L429-L754) · [Before (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L96-L99)

```diff
- .SchematicImageContainer {
-   align-items: center;
-   display: flex;
-   font-size: 2rem;
+ .SchematicPage .ManageSettingsGrid {
+   grid-gap: 1rem;
+   align-items: start;
+   box-sizing: border-box;
+   display: grid;
+   gap: 1rem;
+   grid-template-columns: repeat(2, 1fr);
+   width: 100%
+ }
+ 
+ @media(max-width:60rem) {
+   .SchematicPage .ManageSettingsGrid {
+     grid-template-columns: 1fr
+   }
+ }
+ 
+ ... (310 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L108-L116` → after: `L1189-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L1189-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L1189-L1283) · [Before (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L108-L116)

```diff
- .SchematicImageContainer .LogoLoaderOuter {
-   border-color: #a4a4a4 #f6f6f6 #f6f6f6
- }
- 
- .SchematicImageContainer .SchematicImage {
-   background-position: 50%;
-   background-repeat: no-repeat;
-   background-size: cover;
-   height: 100%;
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailDefaultLabel {
+   font-weight: 800
+ }
+ 
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailPendingLabel {
+   color: #ffb914
+ }
+ 
+ .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailDeleteButton {
+   font-size: .7rem;
+   position: absolute;
+   right: .2rem;
+   top: calc(.2rem + var(--boxOffset, 0px));
+   z-index: 4
+ }
+ 
+ ... (79 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L119-L131` → after: `L1289-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L1289-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L1289-L1295) · [Before (L119-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L119-L131)

```diff
-   top: 0;
-   width: 100%
- }
- 
- .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
-   animation-duration: .3s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
-   isolation: isolate
- }
- 
- .SchematicImageContainer .SchematicImageError {
+   text-align: start;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   z-index: 2
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmSubtitle {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L133-L138` → after: `L1297-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L1297-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L1297-L1303) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L133-L138)

```diff
-   opacity: .4
- }
- 
- .Table {
-   border-collapse: collapse;
-   width: 100%
+   font-size: 1rem;
+   text-align: center
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmButtons {
+   display: flex;
+   gap: .75rem
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L240-L306` → after: `L1405-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L1405-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/147.css#L1405-L1438) · [Before (L240-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/147.css#L240-L306)

```diff
- .StudioTable {
-   background-color: #3c4b68;
-   border: 1px solid #101010;
-   box-sizing: border-box;
-   text-align: left
- }
- 
- .StudioTable thead {
-   background-color: #394980
- }
- 
- .StudioTable thead th {
-   color: #adadad;
-   font-size: .85em;
-   font-weight: 800;
-   padding: .75rem 1rem;
- ... (51 more removed lines; see GitHub link above)
+ .SchematicPage .TexturePackSection .TexturePackList {
+   grid-gap: .6rem;
+   display: grid;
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
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/148.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/148.css` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717)

#### 1. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L1` → after: `L1-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L1-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L1-L28) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L1)

```diff
- .StudioPage {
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

#### 2. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L4-L12` → after: `L31-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L31-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L31-L356) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L4-L12)

```diff
-   gap: 1.5rem;
-   margin: 0 auto;
-   max-width: 100rem;
-   padding-bottom: 4rem
- }
- 
- .StudioPage .StudioPageHeader {
-   align-items: center;
-   display: flex;
+   gap: .5rem;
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
+ ... (310 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L14-L24` → after: `L358-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L358-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L358-L476) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L14-L24)

```diff
-   gap: 1rem;
-   justify-content: space-between
- }
- 
- .StudioPage .StudioPageHeader .StudioPageTitle {
-   font-size: 2rem;
-   margin: 0
- }
- 
- .StudioPageLoader {
-   display: flex;
+   gap: .5rem 1rem;
+   margin-top: 1rem;
+   min-width: 0;
+   padding-top: 1rem;
+   text-align: left
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput {
+   position: relative
+ }
+ 
+ @media(pointer:coarse) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+ ... (103 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L26-L82` → after: `L478-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L478-L481) · [Before (L26-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L26-L82)

```diff
-   padding: 4rem 0
- }
- 
- .StudioPageMessage {
-   color: #d2d2d2;
-   font-size: max(1.2rem, 13px);
-   padding: 4rem 0;
-   text-align: center
- }
- 
- .StudioLeaderboard .StudioLeaderboardBanner {
-   background-color: rgba(255, 185, 20, .12);
-   border-left: .2rem solid #ffb914;
-   display: flex;
-   flex-direction: column;
-   font-size: .9rem;
- ... (41 more removed lines; see GitHub link above)
+   width: 4rem
+ }
+ 
+ .PluginCard .PluginCardIcon img {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L84` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L483) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L84)

```diff
-   height: 1.5rem;
+   height: 100%;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L89-L115` → after: `L488-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L488-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L488-L497) · [Before (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L89-L115)

```diff
-   margin-right: .4rem;
-   vertical-align: -.35rem;
-   width: 1.5rem
- }
- 
- .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition {
-   color: var(--studioTopRankColour)
- }
- 
- .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition.StudioLeaderboardTopPosition1 {
-   --studioTopRankColour: #5ce1d8
- }
- 
- .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition.StudioLeaderboardTopPosition2 {
-   --studioTopRankColour: #ffb914
- }
- ... (11 more removed lines; see GitHub link above)
+   object-fit: contain;
+   width: 100%
+ }
+ 
+ .PluginCard .PluginCardBody {
+   display: flex;
+   flex: 1 1 auto;
+   flex-direction: column;
+   gap: .15rem;
+   min-width: 0;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L119-L126` → after: `L501-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L501-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L501-L512) · [Before (L119-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L119-L126)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   overflow-y: auto
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle {
+ .PluginCard .PluginCardTitle {
+   color: #f6f6f6;
+   font-size: 1.2rem;
+   font-weight: 700;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
+ 
+ .PluginCard .PluginCardDescription {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L129-L188` → after: `L527-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L527-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L527-L536) · [Before (L129-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L129-L188)

```diff
-   font-weight: 700;
-   margin: 1rem 0 0
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
-   display: none
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
-   --boxEdgeColour: #2e3a66;
-   border-width: 2px;
-   box-sizing: border-box;
-   overflow-y: auto;
-   padding: .5rem;
-   width: 100%
- }
- ... (44 more removed lines; see GitHub link above)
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

#### 9. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L290-L342` → after: `L638-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L638-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L638-L701) · [Before (L290-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L290-L342)

```diff
- .StudioTable {
-   background-color: #3c4b68;
-   border: 1px solid #101010;
-   box-sizing: border-box;
-   text-align: left
- }
- 
- .StudioTable thead {
-   background-color: #394980
- }
- 
- .StudioTable thead th {
-   color: #adadad;
-   font-size: .85em;
-   font-weight: 800;
-   padding: .75rem 1rem;
- ... (37 more removed lines; see GitHub link above)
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
+   border: 3px solid transparent;
+   box-sizing: content-box;
+ ... (48 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L344-L356` → after: `L703-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L703-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/148.css#L703-L747) · [Before (L344-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/148.css#L344-L356)

```diff
-   overflow: hidden;
-   position: relative
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
-   height: 100%;
-   object-fit: cover;
-   width: 100%
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableGameName {
-   font-weight: 800
- }
+   justify-content: center;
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
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/149.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/149.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9a6a180846fee0fd478a12e278f7b265fa5206a57760f94e67c2b8b95b837e4)

#### 1. `bundles/preprod.bloxd.io/chunks/css/149.css` (Changed code · before: `L259-L458` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9a6a180846fee0fd478a12e278f7b265fa5206a57760f94e67c2b8b95b837e4R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9a6a180846fee0fd478a12e278f7b265fa5206a57760f94e67c2b8b95b837e4) · [After (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/149.css#L432-L435) · [Before (L259-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/149.css#L259-L458)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   min-height: 0
- }
- 
- .SchematicList {
-   box-sizing: border-box;
-   display: flex;
-   flex-wrap: wrap;
-   justify-content: flex-start;
-   row-gap: .5rem;
-   width: 100%
- }
- 
- ... (184 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby.FirstWorldSetup .FirstWorldSetupLead {
+   align-items: stretch;
+   display: flex;
+   flex: none;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/149.css` (Changed code · before: `L462-L478` → after: `L566-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9a6a180846fee0fd478a12e278f7b265fa5206a57760f94e67c2b8b95b837e4R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9a6a180846fee0fd478a12e278f7b265fa5206a57760f94e67c2b8b95b837e4) · [After (L566-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/149.css#L566-L600) · [Before (L462-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/149.css#L462-L478)

```diff
-   min-height: 8rem;
-   padding: 2rem 1rem
- }
- 
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: opacity .3s
- }
- 
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon.Active {
-   color: #5899f1;
-   opacity: 1
- }
- 
- ... (1 more removed lines; see GitHub link above)
+   width: 4rem
+ }
+ 
+ .PluginCard .PluginCardIcon img {
+   -ms-interpolation-mode: nearest-neighbor;
+   height: 100%;
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+   image-rendering: pixelated;
+   image-rendering: optimize-contrast;
+   object-fit: contain;
+   width: 100%
+ }
+ 
+ .PluginCard .PluginCardBody {
+   display: flex;
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/149.css` (Changed code · before: `L480-L505` → after: `L602-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9a6a180846fee0fd478a12e278f7b265fa5206a57760f94e67c2b8b95b837e4R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9a6a180846fee0fd478a12e278f7b265fa5206a57760f94e67c2b8b95b837e4) · [After (L602-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/149.css#L602-L624) · [Before (L480-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/149.css#L480-L505)

```diff
-   font-size: 1.2rem;
-   text-align: center
- }
- 
- .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
-   color: #fff
- }
- 
- .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
-   opacity: 1
- }
- 
- .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
-   color: #fff
- }
- 
- ... (10 more removed lines; see GitHub link above)
+   display: -webkit-box;
+   font-size: .75rem;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
+ }
+ 
+ .PluginCard .PluginCardToggleLabel {
+   color: #d2d2d2;
+   flex-shrink: 0;
+   font-size: 1rem;
+   font-weight: 700
+ }
+ 
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/176.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/176.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5)

#### 1. `bundles/preprod.bloxd.io/chunks/css/176.css` (Changed code · before: `L397-L398` → after: `L100-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5) · [After (L100-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/176.css#L100-L110) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/176.css#L397-L398)

```diff
- .GenericPopup.CreatorPurchaseSuccessScreen .MiddleScreenPopupBackground.ShowBackground {
-   background-color: rgba(23, 29, 51, .6)
+ .FriendsFeedPage {
+   animation-duration: .3s;
+   animation-duration: .2s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   isolation: isolate;
+   min-height: 100%
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/176.css` (Changed code · before: `L401` → after: `L113-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5) · [After (L113-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/176.css#L113-L156) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/176.css#L401)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreatorPurchaseSuccessPopup {
+ .FriendsFeedPage .FriendsFeedPageBackground {
+   background-color: #1d2540;
+   inset: 0;
+   overflow: hidden;
+   pointer-events: none;
+   position: absolute;
+   z-index: -1
+ }
+ 
+ .FriendsFeedPage .FriendsFeedPageBackground .FriendsFeedPageBackgroundTexture {
+   -ms-interpolation-mode: nearest-neighbor;
+   background-position: 50%;
+   background-size: 8rem;
+   filter: brightness(.6);
+   image-rendering: optimizeSpeed;
+   image-rendering: -o-crisp-edges;
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/176.css` (Changed code · before: `L403-L404` → after: `L158-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5) · [After (L158-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/176.css#L158-L163) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/176.css#L403-L404)

```diff
-   max-height: 100%;
-   overflow: hidden auto
+   display: flex;
+   flex-direction: column;
+   gap: 1.5rem;
+   max-width: 50rem;
+   padding: 0 1.5rem 2rem;
+   width: 100%
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/176.css` (Changed code · before: `L408-L411` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/176.css#L167-L168) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/176.css#L408-L411)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreatorPurchaseSuccessPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
+   .FriendsFeedPage .FriendsFeedPageBody {
+     padding: 0 .75rem 1.5rem
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/176.css` (Changed code · before: `L415` → after: `L172-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5) · [After (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/176.css#L172-L178) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/176.css#L415)

```diff
- .CreatorPurchaseSuccess {
+ .FriendsFeedPage .FriendsFeedPageBody .FriendsFeedPageTitle {
+   font-size: 2rem;
+   font-weight: inherit;
+   margin: 0
+ }
+ 
+ .FriendsFeedPage .FriendsFeedPageMessage {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/176.css` (Changed code · before: `L419-L421` → after: `L182-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0cde54fd63183578a90da861468767da2cdcb46dae4c56791bb153f8197d54e5) · [After (L182-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/176.css#L182-L186) · [Before (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/176.css#L419-L421)

```diff
-   gap: max(1rem, 8px);
-   max-width: 100%;
-   width: 35rem
+   font-size: 2rem;
+   gap: .75rem;
+   justify-content: center;
+   min-height: 50vh;
+   text-align: center
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/177.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/177.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-255ec0bd9f5912897906d3b1115ba4ec61e53a7473e4f8308b8c0d135e600422)

#### 1. `bundles/preprod.bloxd.io/chunks/css/177.css` (Changed code · before: `L100` → after: `L100-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-255ec0bd9f5912897906d3b1115ba4ec61e53a7473e4f8308b8c0d135e600422R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-255ec0bd9f5912897906d3b1115ba4ec61e53a7473e4f8308b8c0d135e600422) · [After (L100-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/177.css#L100-L182) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/177.css#L100)

```diff
- .Crosshair {
+ .PlayerProfileFriendsFeed {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   max-width: 50rem
+ }
+ 
+ .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedMore {
+   align-self: flex-start
+ }
+ 
+ .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedSeeAll {
+   align-self: flex-start;
+   color: #82b3f5;
+   font-size: .9rem;
+   margin-top: -.35rem;
+ ... (67 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/177.css` (Changed code · before: `L102-L103` → after: `L184-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-255ec0bd9f5912897906d3b1115ba4ec61e53a7473e4f8308b8c0d135e600422R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-255ec0bd9f5912897906d3b1115ba4ec61e53a7473e4f8308b8c0d135e600422) · [After (L184-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/177.css#L184-L382) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/177.css#L102-L103)

```diff
-   color: #fff;
-   display: flex;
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
+ ... (183 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/177.css` (Changed code · before: `L105-L239` → after: `L384-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-255ec0bd9f5912897906d3b1115ba4ec61e53a7473e4f8308b8c0d135e600422R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-255ec0bd9f5912897906d3b1115ba4ec61e53a7473e4f8308b8c0d135e600422) · [After (L384-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/177.css#L384-L463) · [Before (L105-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/177.css#L105-L239)

```diff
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
- }
- ... (119 more removed lines; see GitHub link above)
+   width: 2rem
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem .PlayerProfileFriendsFeedRowAchievementText {
+   display: flex;
+   flex-direction: column;
+   min-width: 0
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem .PlayerProfileFriendsFeedRowAchievementText .PlayerProfileFriendsFeedRowAchie … [truncated]
+   font-weight: 800
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem .PlayerProfileFriendsFeedRowAchievementText .PlayerProfileFriendsFeedRowAchie … [truncated]
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementMore {
+   color: #d2d2d2;
+ ... (64 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/182.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/182.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L1-L216` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/182.css#L1) · [Before (L1-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/182.css#L1-L216)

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
- ... (200 more removed lines; see GitHub link above)
+ .AuthCallback {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L220-L221` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/182.css#L5-L6) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/182.css#L220-L221)

```diff
-   font-size: 2rem;
-   gap: .75rem;
+   height: 100vh;
+   height: 100dvh;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L223-L224` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/182.css#L8) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/182.css#L223-L224)

```diff
-   min-height: 50vh;
-   text-align: center
+   width: 100vw
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/182.css` (Changed code · before: `L227-L229` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecef88748b28730aeef93823d2b573cd5d06e2c2d278c69695bb472270fb969a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/182.css#L11-L12) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/182.css#L227-L229)

```diff
- .MetaInventoryPage .MetaInventoryPageMessage .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
+ .AuthCallback .LogoLoader {
+   font-size: 14rem
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/183.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/183.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149)

#### 1. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L1-L6` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/183.css#L1) · [Before (L1-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/183.css#L1-L6)

```diff
- .PlayerProfile {
-   animation-duration: .3s;
-   animation-duration: .2s;
-   animation-fill-mode: backwards;
-   animation-iteration-count: 1;
-   animation-name: fadeIn;
+ .ShaderPackBrowse {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L10-L14` → after: `L259-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L259-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/183.css#L259-L415) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/183.css#L10-L14)

```diff
-   isolation: isolate
- }
- 
- .PlayerProfile .PlayerProfileBackgroundContainer {
-   background-color: #1d2540;
+   padding-top: 4rem;
+   text-align: center
+ }
+ 
+ .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseMessage .LogoLoaderOuter {
+   font-size: 3rem
+ }
+ 
+ .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseGrid {
+   display: grid;
+   grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
+   max-width: 90rem;
+   width: 100%
+ }
+ 
+ .ShaderPackBrowse .ShaderPackBrowseResults.Loading {
+ ... (141 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L35-L101` → after: `L423-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L423-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/183.css#L423-L434) · [Before (L35-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/183.css#L35-L101)

```diff
- .PlayerProfile .PlayerProfileBackgroundContainer {
-   font-size: 2rem
- }
- 
- .PlayerProfile .PlayerProfileHeader {
-   align-items: center;
-   display: flex;
-   padding: .6rem .75rem
- }
- 
- .PlayerProfile .PlayerProfileHeader .BackButton {
-   font-size: 1.5rem;
-   padding-left: .3rem;
-   position: relative
- }
- 
- ... (51 more removed lines; see GitHub link above)
+ .ShaderPackCardTile .ShaderPackPreviewsNotice {
+   --diagonal: 33.690067526deg
+ }
+ 
+ .ShaderPackPreviewsNotice>span {
+   background-color: rgba(40, 51, 90, .85);
+   color: #fff;
+   flex: none;
+   font-size: 4.5cqw;
+   font-weight: 700;
+   opacity: .5;
+   padding: .2em .6em;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L103-L672` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/183.css#L436-L437) · [Before (L103-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/183.css#L103-L672)

```diff
-   word-break: break-word
- }
- 
- .PlayerProfile .PlayerProfileLeft .PlayerProfileOwnName {
-   align-items: center;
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
- ... (554 more removed lines; see GitHub link above)
+   text-transform: uppercase;
+   transform: rotate(var(--diagonal));
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L674-L1385` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/183.css#L439) · [Before (L674-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/183.css#L674-L1385)

```diff
-   width: .7rem
- }
- 
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphWeek:nth-child(-n+2) .PlayerProfilePlayGraphMonth {
-   display: flex;
-   justify-content: flex-end
- }
- 
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphDay {
-   background-color: #3c4b68;
-   height: .7rem;
-   width: .7rem
- }
- 
- .PlayerProfilePlayGraph .PlayerProfilePlayGraphDay.PlayerProfilePlayGraphPlayed {
-   background-color: #1dd06d
- ... (696 more removed lines; see GitHub link above)
+   width: 150cqw
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L1487-L1495` → after: `L541-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L541-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/183.css#L541-L564) · [Before (L1487-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/183.css#L1487-L1495)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent {
-   --boxEdgeColour: #ffb914;
-   --boxRimColour: #ffb914;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: .75rem;
-   max-width: 50rem;
-   padding: 1rem 1.25rem 1.25rem;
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
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L1499-L1573` → after: `L568-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L568-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/183.css#L568-L572) · [Before (L1499-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/183.css#L1499-L1573)

```diff
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginHeadline {
-   align-items: center;
-   display: flex;
-   font-size: 1.5rem;
-   font-weight: 800;
-   gap: .6rem
- }
- 
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginHeadline .PlayerProfileLoginHeadlineIcon {
-   color: #ffd572;
-   flex-shrink: 0
- }
- 
- .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginBody {
-   color: #d2d2d2;
-   font-size: 1rem
- ... (59 more removed lines; see GitHub link above)
+ .ShaderPackViewPicker .ShaderPackViewOption span {
+   align-items: center;
+   display: flex;
+   font-size: 1rem;
+   inset: 0;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/183.css` (Changed code · before: `L1575-L1623` → after: `L574-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-41ed7f0ecc9bd52173b0e4c7dc8b427c3954e182e2941376f27008403c64b149) · [After (L574-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/183.css#L574-L579) · [Before (L1575-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/183.css#L1575-L1623)

```diff
-   width: 2.5rem
- }
- 
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText {
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-width: 0;
-   padding: .7rem 0
- }
- 
- .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText .PlayerProfileLoginRowSubtitle {
-   color: #d2d2d2;
-   font-size: .85rem
- }
- 
- ... (33 more removed lines; see GitHub link above)
+   position: absolute
+ }
+ 
+ .ShaderPackViewPicker .ShaderPackViewOption.Selected {
+   border-color: #ffb914
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/184.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/184.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9)

#### 1. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L100-L103` → after: `L574-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/184.css#L574-L586) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/184.css#L100-L103)

```diff
- .MetaInventoryItemArt {
-   align-items: center;
-   background-color: #2e3a66;
-   display: flex;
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
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L105-L106` → after: `L588-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L588-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/184.css#L588-L605) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/184.css#L105-L106)

```diff
-   font-size: 2.6rem;
-   height: 4.5rem;
+   font: inherit;
+   padding: 0;
+   position: relative;
+   width: 7rem
+ }
+ 
+ .ShaderPackViewPicker .ShaderPackViewOption img {
+   display: block;
+   height: 100%;
+   object-fit: cover;
+   width: 100%
+ }
+ 
+ .ShaderPackViewPicker .ShaderPackViewOption span {
+   align-items: center;
+   display: flex;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L172-L594` → after: `L610-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L610-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/184.css#L610-L612) · [Before (L172-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/184.css#L172-L594)

```diff
- .MetaInventoryPage .MetaInventoryPageHeader {
-   align-items: center;
-   display: flex;
-   padding: .6rem .75rem
- }
- 
- .MetaInventoryPage .MetaInventoryPageHeader .BackButton {
-   font-size: 1.5rem;
-   padding-left: .3rem;
-   position: relative
- }
- 
- @media(pointer:coarse) {
-   .MetaInventoryPage .MetaInventoryPageHeader .BackButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
- ... (407 more removed lines; see GitHub link above)
+ .ShaderPackViewPicker .ShaderPackViewOption.Selected {
+   border-color: #ffb914
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/194.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/194.css` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551)

#### 1. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L1` → after: `L1-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L1-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L1-L7) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L1)

```diff
- .ShaderPackBrowse {
+ .ControlsContainer {
+   margin-bottom: 2rem;
+   margin-top: 2rem
+ }
+ 
+ .ControlsContainer,
+ .ControlsContainer .ControlsSection {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L4` → after: `L10-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L10-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L10-L175) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L4)

```diff
-   font-weight: 700;
+   gap: .5rem
+ }
+ 
+ .ControlsContainer .ControlsSection .ControlsSectionHeader {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   justify-content: space-between;
+   margin-top: 1rem;
+   padding: .4rem .2rem;
+   -webkit-user-select: none;
+   user-select: none
+ }
+ 
+ @media(hover:hover) {
+   .ControlsContainer .ControlsSection .ControlsSectionHeader:hover .ControlsSectionTitle {
+ ... (150 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L6-L46` → after: `L177-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L177-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L177-L188) · [Before (L6-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L6-L46)

```diff
-   padding-bottom: 1rem;
-   width: 100%
- }
- 
- .ShaderPackBrowse .BackButton {
-   font-size: 2rem;
-   padding-left: .3rem
- }
- 
- .ShaderPackBrowse .ShaderPackBrowseHeader {
-   background-color: rgba(57, 73, 128, .4);
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   padding: .5rem .75rem
- }
- ... (25 more removed lines; see GitHub link above)
+   justify-content: center
+ }
+ 
+ .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer .ControlBindingAddInput .InputContainer {
+   height: 2.2rem;
+   position: relative
+ }
+ 
+ .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer .ControlBindingAddInput .InputContainer .InputOverlay {
+   align-items: center;
+   display: flex;
+   height: 100%;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L48-L359` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L190) · [Before (L48-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L48-L359)

```diff
-   line-height: 1em;
-   min-width: 6.6em;
-   padding: .3em .45em .3em .6em;
-   text-shadow: none;
-   transition: border-color .2s, color .2s
- }
- 
- @media(hover:hover) {
-   .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .BloxdDropdownControl:hover {
-     border-color: #b3820e
-   }
- }
- 
- .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .BloxdDropdownControl.pad-focused {
-   border-color: #b3820e
- }
- ... (296 more removed lines; see GitHub link above)
+   min-width: 2rem;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L361-L372` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L192-L194) · [Before (L361-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L361-L372)

```diff
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
- 
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText .ShaderPackCardNotice {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   color: #82b3f5;
-   display: -webkit-box;
-   font-size: .9rem;
-   overflow-x: hidden;
-   overflow-y: hidden;
+   padding: 0 .5rem;
+   pointer-events: none;
+   position: relative;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L375-L385` → after: `L197-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L197-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L197-L218) · [Before (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L375-L385)

```diff
-   white-space: normal
- }
- 
- .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText .ShaderPackCardNotice.Warning {
-   color: #ffd572
- }
- 
- .ShaderPackCard .ShaderPackCardStats {
-   display: flex;
-   gap: .4rem;
-   pointer-events: none;
+   z-index: 2
+ }
+ 
+ .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer .ControlBindingAddInput .InputContainer .InputOverlay .InputOverlayPlaceholder {
+   font-size: 1rem;
+   opacity: .6
+ }
+ 
+ .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer .ControlBindingAddInput .InputContainer input {
+   background-color: #1d2540;
+   border: 1px solid transparent;
+   border-radius: 0;
+   box-sizing: border-box;
+   caret-color: transparent;
+   color: transparent;
+   cursor: pointer;
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L387-L396` → after: `L220-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L220-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L220-L384) · [Before (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L387-L396)

```diff
-   right: 0;
-   top: 0
- }
- 
- .ShaderPackCard .ShaderPackCardStats .LikeButton {
-   pointer-events: auto
- }
- 
- .ShaderPackCard .ShaderPackCardStats .LikeButton,
- .ShaderPackCard .ShaderPackCardStats .ShaderPackCardUses {
+   text-align: center;
+   top: 0;
+   transition: border .1s;
+   width: 100%;
+   z-index: 1
+ }
+ 
+ .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer .ControlBindingAddInput .InputContainer input:active,
+ .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer .ControlBindingAddInput .InputContainer input:focus {
+   border: 1px solid #ffb914;
+   outline: none
+ }
+ 
+ .ControlsContainer .ControlRow .ControlRowInner .ControlBindingsContainer .ControlBindingAddButton {
+   font-size: 1.1rem
+ }
+ ... (149 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L398-L404` → after: `L386-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L386-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L386-L499) · [Before (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L398-L404)

```diff
-   font-size: 1rem;
-   height: 1.7rem
- }
- 
- .ShaderPackCard .ShaderPackCardStats .ShaderPackCardUses {
-   align-items: center;
-   background-color: rgba(29, 37, 64, .4);
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.1rem;
+   height: 40px;
+   justify-content: center;
+   padding: 0;
+   width: 44px
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowIcon.Placeholder {
+   visibility: hidden
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox.Open .HudElementRowHead .HudElementRowName {
+   color: #3fd2f2
+ }
+ ... (98 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L406-L414` → after: `L501-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L501-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L501-L518) · [Before (L406-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L406-L414)

```diff
-   display: flex;
-   gap: .3rem;
-   padding: 0 .4rem
- }
- 
- .ShaderPackPreviewsNotice {
-   --diagonal: 29.3577535428deg;
-   container-type: size;
-   align-items: center;
+   font-size: .85em
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryChevron,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryChevron {
+   color: #ffce5b;
+   font-size: 1.5rem;
+   transform: rotate(-90deg);
+   transition: transform .2s
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox[aria-expanded=true] .FeaturedSettingsEntryChevron,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox[aria-expanded=true] .FeaturedSettingsEntryChevron {
+   transform: none
+ }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L418-L429` → after: `L551-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L551-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L551-L589) · [Before (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L418-L429)

```diff
-   overflow: hidden;
-   pointer-events: none;
-   position: absolute
- }
- 
- .ShaderPackCardTile .ShaderPackPreviewsNotice {
-   --diagonal: 33.690067526deg
- }
- 
- .ShaderPackPreviewsNotice>span {
-   background-color: rgba(40, 51, 90, .85);
-   color: #fff;
+   padding: 0 12px
+ }
+ 
+ .HudFullScreenEditor .HudEditorSide .HudEditorScroll {
+   flex: 1 1;
+   min-height: 0;
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: 0 6px calc(8px + var(--notchBottom, 0px))
+ }
+ 
+ .HudFullScreenEditor .HudEditorStage {
+   box-sizing: border-box;
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+ ... (23 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L431-L432` → after: `L591-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L591-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L591-L638) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L431-L432)

```diff
-   font-size: 4.5cqw;
-   font-weight: 700;
+   height: 50%;
+   padding: max(8px, var(--notchTop)) 8px 8px
+ }
+ 
+ .HudFullScreenEditor .HudElementRow.Open {
+   outline: 2px solid #3fd2f2;
+   outline-offset: -2px
+ }
+ 
+ .HudEditorScroll {
+   font-size: 1.1rem
+ }
+ 
+ .HudEditorScroll .SettingBox {
+   --boxEdgeWidth: 1px;
+   --boxRimWidth: 0.15rem;
+ ... (32 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L434-L439` → after: `L640-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L640-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L640-L686) · [Before (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L434-L439)

```diff
-   padding: .2em .6em;
-   text-align: center;
-   text-transform: uppercase;
-   transform: rotate(var(--diagonal));
-   white-space: nowrap;
-   width: 150cqw
+   pointer-events: none
+ }
+ 
+ .HudEditorScroll .SettingBoxGroup {
+   display: flex;
+   flex-direction: column;
+   gap: 0
+ }
+ 
+ .HudEditorScroll .SettingBoxGroup>.SettingBox {
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12)
+ }
+ 
+ .HudEditorScroll .SettingBoxGroup>.SettingBox:first-of-type {
+   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 .15rem 0 0 hsla(0, 0%, 96%, .12)
+ }
+ ... (31 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L541-L543` → after: `L788-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L788-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L788-L964) · [Before (L541-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L541-L543)

```diff
- .ShaderPackViewPicker {
-   display: flex;
-   gap: .4rem;
+ .HudPreviewBox {
+   display: flex;
+   justify-content: center;
+   width: 100%
+ }
+ 
+ .HudPreviewBox .HudPreviewStage {
+   border: 1px solid #101010;
+   flex-shrink: 0;
+   overflow: hidden;
+   position: relative
+ }
+ 
+ .HudPreviewBox .HudPreviewStage .HudPreviewFrame {
+   border: 0;
+   left: 0;
+ ... (161 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L545-L552` → after: `L966-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L966-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L966-L1060) · [Before (L545-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L545-L552)

```diff
-   overflow-x: auto
- }
- 
- .ShaderPackViewPicker .ShaderPackViewOption {
-   aspect-ratio: 16/9;
-   background-color: #394980;
-   border: .15rem solid transparent;
-   color: inherit;
+   position: absolute;
+   width: 0
+ }
+ 
+ html.HudPreviewDoc .LeftMenuButtons>.LeftMenuButton.HudPreviewGhost {
+   opacity: calc(var(--hud-key-opacity, 1)*.35)
+ }
+ 
+ html.HudPreviewDoc .LeftMenuButtons>.LeftMenuButton.HudPreviewParked {
+   left: calc(100% + var(--left-menu-gap) + var(--parked)*(max(var(--left-menu-key-floor), var(--left-menu-row-key)) + var(--left-menu-gap)));
+   position: absolute;
+   top: 0
+ }
+ 
+ html.HudPreviewDoc .HudPreviewCrosshair {
+   background: linear-gradient(#fff, #fff) 50%/2px 100% no-repeat, linear-gradient(#fff, #fff) 50%/100% 2px no-repeat;
+ ... (79 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/194.css` (Changed code · before: `L555-L579` → after: `L1113-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-91dc8c6bec3dc4ff0aa484cb2df46b72dde79ad7655ea36082b884813ccb7551) · [After (L1113-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/194.css#L1113-L1120) · [Before (L555-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/194.css#L555-L579)

```diff
-   font: inherit;
-   padding: 0;
-   position: relative;
-   width: 7rem
- }
- 
- .ShaderPackViewPicker .ShaderPackViewOption img {
-   display: block;
-   height: 100%;
-   object-fit: cover;
-   width: 100%
- }
- 
- .ShaderPackViewPicker .ShaderPackViewOption span {
-   align-items: center;
-   display: flex;
- ... (9 more removed lines; see GitHub link above)
+   font-size: 1.2rem;
+   min-height: 44px;
+   min-width: 44px
+ }
+ 
+ .ControlsContainer.QuickChatPhrasesSection .QuickChatPhrasesResetAll {
+   align-self: flex-end
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/195.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/195.css` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5)

#### 1. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L1)

```diff
- .ShaderPackInformation {
+ .PlayerProfileAchievements {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L48-L113` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L5-L9) · [Before (L48-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L48-L113)

```diff
-   grid-template-columns: 1fr minmax(0, auto) 1fr;
-   padding: .5rem 0
- }
- 
- .ShaderPackInformation .ShaderPackInformationHeader h1 {
-   font-size: 2.2rem;
-   grid-column: 2;
-   line-height: 2.6rem;
-   margin: 0;
-   overflow-wrap: anywhere;
-   text-align: center
- }
- 
- .ShaderPackInformation .ShaderPackInformationHeader .ShaderPackInformationActions {
-   grid-column: 3;
-   justify-self: end;
- ... (50 more removed lines; see GitHub link above)
+   max-width: 32rem
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsTitle {
+   font-size: 1.25rem;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L117` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L13-L22) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L117)

```diff
- .ShaderPackInformation .ShaderPackFacts {
+ .PlayerProfileAchievements .PlayerProfileAchievementsLoading {
+   background-color: rgba(57, 73, 128, .4);
+   height: 2.6rem
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsNote {
+   color: #d2d2d2
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L123-L144` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L28-L32) · [Before (L123-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L123-L144)

```diff
- .ShaderPackInformation .ShaderPackFacts .ShaderPackDescription {
-   font-size: 1.15rem;
-   margin: 0;
-   overflow-wrap: anywhere;
-   white-space: pre-wrap
- }
- 
- .ShaderPackInformation .ShaderPackFacts>.ShaderPackInformationActions {
-   align-self: flex-end
- }
- 
- @container shaderPackBody (max-width: 40rem) {
-   .ShaderPackInformation .ShaderPackFacts>.ShaderPackInformationActions {
-     align-self: center
-   }
- }
- ... (6 more removed lines; see GitHub link above)
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .AchievementLevelChip {
+   align-self: flex-start
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsClaim {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L148-L232` → after: `L36-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L36-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L36-L64) · [Before (L148-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L148-L232)

```diff
-   gap: .4rem
- }
- 
- .ShaderPackInformation .ShaderPackFacts .ShaderPackFeatureList .ShaderPackAuthor {
-   align-items: center;
-   display: flex;
-   gap: .4rem;
-   margin-right: .4rem
- }
- 
- .ShaderPackInformation .ShaderPackFacts .ShaderPackFeatureList .ShaderPackBloxdhubLogo {
-   display: flex;
-   flex-shrink: 0
- }
- 
- .ShaderPackInformation .ShaderPackFacts .ShaderPackFeatureList .ShaderPackBloxdhubLogo img {
- ... (69 more removed lines; see GitHub link above)
+   gap: .5rem 1rem
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsClaim .PlayerProfileAchievementsClaimButton {
+   font-size: .9rem
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsClaim .PlayerProfileAchievementsClaimButton .ButtonBody {
+   white-space: normal
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsClaim .PlayerProfileAchievementsNote {
+   font-size: .9rem
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsPennant {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L234-L255` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L66-L70) · [Before (L234-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L234-L255)

```diff
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
-   margin: 0
- }
- 
- .ShaderPackInformation .ShaderPackFacts .ShaderPackFactList div {
-   background-color: rgba(57, 73, 128, .4);
-   padding: .5rem .75rem
- }
- 
- .ShaderPackInformation .ShaderPackFacts .ShaderPackFactList dt {
-   color: #adadad;
-   font-size: .95rem
- }
- 
- .ShaderPackInformation .ShaderPackFacts .ShaderPackFactList dd {
- ... (6 more removed lines; see GitHub link above)
+   gap: .4rem 1.25rem;
+   grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr))
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsSets .PlayerProfileAchievementsSet {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L258-L375` → after: `L73-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L73-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L73-L91) · [Before (L258-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L258-L375)

```diff
-   gap: .75rem;
-   padding: .75rem
- }
- 
- .ShaderPackOwnerPanel .ShaderPackOwnerNotice {
-   align-items: flex-start;
-   color: #82b3f5;
-   display: flex;
-   font-size: 1.1rem;
-   gap: .5rem
- }
- 
- .ShaderPackOwnerPanel .ShaderPackOwnerNotice.Warning {
-   color: #ffd572
- }
- 
- ... (102 more removed lines; see GitHub link above)
+   gap: .15rem;
+   min-width: 0
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsSets .PlayerProfileAchievementsSet .PlayerProfileAchievementsSetName {
+   font-size: .9rem;
+   overflow-x: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
+ 
+ .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsSets .PlayerProfileAchievementsSet .AchievementProgressLabel {
+   min-width: 5ch;
+   text-align: right
+ }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L378` → after: `L94-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L94-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L94-L182) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L378)

```diff
-   bottom: 0;
+   box-sizing: content-box;
+   color: inherit;
+   color: #d2d2d2;
+   cursor: pointer;
+   font: inherit;
+   font-size: .9rem;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: -.35rem 0 0;
+   padding: 0;
+   position: relative;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
+ }
+ 
+ ... (73 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L383-L392` → after: `L291-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L291-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L291-L320) · [Before (L383-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L383-L392)

```diff
-   padding: .5rem;
-   position: absolute
- }
- 
- .ShaderPackPreviews .ShaderPackPreviewStage .ShaderPackStageButton .ShaderPackStageButtonFace {
-   align-items: center;
-   background-color: rgba(23, 29, 51, .6);
-   display: flex;
-   gap: .3em;
-   padding: .2em .5em
+   min-width: 0;
+   overflow-x: auto;
+   overflow-y: hidden;
+   position: relative;
+   scrollbar-width: none
+ }
+ 
+ .MenuBarTabs::-webkit-scrollbar {
+   display: none
+ }
+ 
+ .MenuBarTabs .SegmentedToggle {
+   background: none;
+   border: none;
+   box-shadow: none;
+   gap: .4rem;
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L396-L402` → after: `L324-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L324-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L324-L334) · [Before (L396-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L396-L402)

```diff
-   .ShaderPackPreviews .ShaderPackPreviewStage .ShaderPackStageButton:hover .ShaderPackStageButtonFace {
-     background-color: rgba(23, 29, 51, .85)
-   }
- }
- 
- .ShaderPackPreviews .ShaderPackPreviewStage .ShaderPackStageButton.pad-focused .ShaderPackStageButtonFace {
-   background-color: rgba(23, 29, 51, .85)
+   .MenuBarTabs .SegmentedToggle .SegmentedToggleOption:hover {
+     background-color: #394980;
+     box-shadow: inset 0 -.2rem 0 #b3820e;
+     color: #fff
+   }
+ }
+ 
+ .MenuBarTabs .SegmentedToggle .SegmentedToggleOption.pad-focused {
+   background-color: #394980;
+   box-shadow: inset 0 -.2rem 0 #b3820e;
+   color: #fff
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L406-L472` → after: `L338-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L338-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L338-L426) · [Before (L406-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L406-L472)

```diff
-   .ShaderPackPreviews .ShaderPackPreviewStage .ShaderPackStageButton:active .ShaderPackStageButtonFace {
-     background-color: rgba(23, 29, 51, .85)
-   }
- }
- 
- .ShaderPackPreviews .ShaderPackPreviewStage .ShaderPackStageButton.Left {
-   left: 0
- }
- 
- .ShaderPackPreviews .ShaderPackPreviewStage .ShaderPackStageButton.Right {
-   right: 0
- }
- 
- .ShaderPackFullSize {
-   align-items: center;
-   background-color: rgba(23, 29, 51, .85);
- ... (51 more removed lines; see GitHub link above)
+   .MenuBarTabs .SegmentedToggle .SegmentedToggleOption:active {
+     background-color: #394980;
+     box-shadow: inset 0 -.2rem 0 #b3820e;
+     color: #fff
+   }
+ }
+ 
+ .MenuBarTabs .SegmentedToggle .SegmentedToggleOption.SegmentedToggleOptionSelected {
+   background-color: #3c4b68;
+   box-shadow: inset 0 -.3rem 0 #ffb914;
+   color: #ffb914;
+   cursor: default
+ }
+ 
+ .MenuBarTabs .SegmentedToggle .SegmentedToggleOption:active,
+ .MenuBarTabs .SegmentedToggle .SegmentedToggleOption[data-pressing] {
+ ... (73 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L574-L576` → after: `L528-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L528-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L528-L546) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L574-L576)

```diff
- .ShaderPackViewPicker {
-   display: flex;
-   gap: .4rem;
+ .UnlockedAchievementIcon {
+   display: inline-flex
+ }
+ 
+ .AchievementShowcaseBanner {
+   background: linear-gradient(#463bd9, #6d2895);
+   clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - .9rem), 0 100%);
+   display: flex;
+   gap: .5rem;
+   justify-content: space-around;
+   padding: .8rem .8rem 1.6rem
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot {
+   align-items: center;
+   display: flex;
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L578-L584` → after: `L548-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L548-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L548-L569) · [Before (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L578-L584)

```diff
-   overflow-x: auto
- }
- 
- .ShaderPackViewPicker .ShaderPackViewOption {
-   aspect-ratio: 16/9;
-   background-color: #394980;
-   border: .15rem solid transparent;
+   width: 6.5rem
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot .AchievementShowcaseSlotTitle {
+   -webkit-line-clamp: 2;
+   -webkit-box-orient: vertical;
+   display: -webkit-box;
+   font-size: .8rem;
+   font-weight: 800;
+   max-width: 100%;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-align: center;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L591-L612` → after: `L578-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L578-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/195.css#L578-L626) · [Before (L591-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/195.css#L591-L612)

```diff
-   width: 7rem
- }
- 
- .ShaderPackViewPicker .ShaderPackViewOption img {
-   display: block;
-   height: 100%;
-   object-fit: cover;
-   width: 100%
- }
- 
- .ShaderPackViewPicker .ShaderPackViewOption span {
-   align-items: center;
-   display: flex;
-   font-size: 1rem;
-   inset: 0;
-   justify-content: center;
- ... (6 more removed lines; see GitHub link above)
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
+ }
+ 
+ @media(hover:hover) {
+   .AchievementShowcaseBanner .AchievementShowcaseSlot.Pickable:hover {
+     filter: brightness(1.15)
+   }
+ }
+ 
+ .AchievementShowcaseBanner .AchievementShowcaseSlot.Pickable.pad-focused {
+   filter: brightness(1.15)
+ }
+ 
+ @media(hover:none) {
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/261.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/261.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57)

#### 1. `bundles/preprod.bloxd.io/chunks/css/261.css` (Changed code · before: `L100` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/261.css#L784-L785) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/261.css#L100)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.RankBenefitPopupPanel {
+ .CharCustomisationPiecePanel {
+   align-items: center;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/261.css` (Changed code · before: `L111-L125` → after: `L789-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57) · [After (L789-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/261.css#L789-L795) · [Before (L111-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/261.css#L111-L125)

```diff
-   max-width: min(90vw, 34rem);
-   text-align: center
- }
- 
- @media(max-height:500px) {
-   .PromptGenericPopup.RankBenefitPopup {
-     max-width: min(90vw, 48rem)
-   }
- }
- 
- .PromptGenericPopup.RankBenefitPopup .PopupHeader {
-   order: -2
- }
- 
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupLogo {
+   gap: .5rem;
+   max-height: 100%;
+   padding: .5rem
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelIcon {
+   color: #ffb914;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/261.css` (Changed code · before: `L127-L158` → after: `L797-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57) · [After (L797-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/261.css#L797-L800) · [Before (L127-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/261.css#L127-L158)

```diff
-   height: 4.5rem;
-   margin-bottom: .75rem;
-   order: -1;
-   width: 4.5rem
- }
- 
- @media(max-height:600px) {
-   .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupLogo {
-     display: none
-   }
- }
- 
- @media(orientation:landscape)and (max-height:500px)and (min-height:341px) {
-   .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupLogo {
-     display: block;
-     height: max(4rem, 30px);
- ... (16 more removed lines; see GitHub link above)
+   font-size: 1.6rem
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/261.css` (Changed code · before: `L161-L287` → after: `L803-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57) · [After (L803-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/261.css#L803-L827) · [Before (L161-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/261.css#L161-L287)

```diff
-   gap: .5rem
- }
- 
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreCta .NewButton {
-   font-size: 1.5rem;
-   font-weight: 800;
-   width: 100%
- }
- 
- @media(pointer:coarse) {
-   .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreCta .NewButton {
-     box-sizing: border-box;
-     min-height: 44px
-   }
- }
- 
- ... (111 more removed lines; see GitHub link above)
+   gap: .4rem;
+   min-height: 0;
+   overflow-y: auto;
+   padding: .2rem;
+   scrollbar-color: #3c4b68 transparent;
+   scrollbar-width: thin
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours::-webkit-scrollbar-track {
+   background-color: transparent
+ }
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/261.css` (Changed code · before: `L290-L292` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/261.css#L830) · [Before (L290-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/261.css#L290-L292)

```diff
-   font: inherit;
-   font-size: max(1.1rem, 13px);
-   margin-top: .75rem;
+   height: 2.6rem;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/261.css` (Changed code · before: `L294-L303` → after: `L832-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57) · [After (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/261.css#L832-L833) · [Before (L294-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/261.css#L294-L303)

```diff
-   text-decoration: underline
- }
- 
- @media(pointer:coarse) {
-   .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupAllBenefits {
-     box-sizing: border-box;
-     margin-top: 0;
-     min-height: 44px;
-     min-width: 44px
-   }
+   transition: transform .15s;
+   width: 2.6rem
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/261.css` (Changed code · before: `L307-L313` → after: `L837-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57) · [After (L837-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/261.css#L837-L843) · [Before (L307-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/261.css#L307-L313)

```diff
-   .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupAllBenefits:hover {
-     color: #d2d2d2
-   }
- }
- 
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupAllBenefits.pad-focused {
-   color: #d2d2d2
+   .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption:hover {
+     transform: scale(1.1)
+   }
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption.pad-focused {
+   transform: scale(1.1)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/261.css` (Changed code · before: `L317-L327` → after: `L847-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-893e7ce856d77a1f7bd9a025bffe9fd8dbe00492d3345f7a30e96c6ba42b3a57) · [After (L847-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/261.css#L847-L854) · [Before (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/261.css#L317-L327)

```diff
-   .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupAllBenefits:active {
-     color: #d2d2d2
-   }
- }
- 
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupNote {
-   color: #adadad;
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   margin: .5rem 0 0
- }
+   .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption:active {
+     transform: scale(1.1)
+   }
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption.CosmeticColorOptionSelected {
+   border: .25rem solid #ffb914
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/262.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/262.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L100` → after: `L625-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L625-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/262.css#L625-L699) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/262.css#L100)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.RankBenefitPopupPanel {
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

#### 2. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L102-L184` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/262.css#L701-L702) · [Before (L102-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/262.css#L102-L184)

```diff
-   max-height: calc(100dvh - 5rem);
-   overflow-x: hidden;
-   overflow-y: auto
- }
- 
- .PromptGenericPopup.RankBenefitPopup {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   max-width: min(90vw, 34rem);
-   text-align: center
- }
- 
- @media(max-height:500px) {
-   .PromptGenericPopup.RankBenefitPopup {
-     max-width: min(90vw, 48rem)
- ... (67 more removed lines; see GitHub link above)
+   color: #fff;
+   display: flex;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L186-L187` → after: `L704-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/262.css#L704-L708) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/262.css#L186-L187)

```diff
-   font-weight: 800;
-   padding: .1rem .6rem;
+   font-weight: 900;
+   height: 1.5rem;
+   justify-content: center;
+   min-width: 1.5rem;
+   padding: 0 .25rem;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L190-L268` → after: `L711-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L711-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/262.css#L711-L734) · [Before (L190-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/262.css#L190-L268)

```diff
-   right: .5rem;
-   text-shadow: none;
-   top: 0;
-   transform: translateY(-55%);
-   white-space: nowrap;
-   z-index: 2
- }
- 
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton {
-   font-size: max(1.75rem, 18px);
-   min-height: max(3.5rem, 52px)
- }
- 
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton:not(.DisabledNewButton) {
-   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
- }
- ... (63 more removed lines; see GitHub link above)
+   right: -.6rem;
+   top: -.6rem;
+   z-index: 3
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard {
+   flex-grow: 1
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingLeaderboardEmpty {
+   color: #d2d2d2;
+   font-weight: 800;
+   margin: auto 0;
+   padding: 1rem 0;
+   text-align: center
+ }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L274-L288` → after: `L812-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L812-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/262.css#L812-L822) · [Before (L274-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/262.css#L274-L288)

```diff
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupDetailsColumns {
-   column-count: 2;
-   column-gap: 1.5rem
- }
- 
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupDetailsColumns li {
-   break-inside: avoid;
-   page-break-inside: avoid
- }
- 
- .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupAllBenefits {
-   background: none;
-   border: 0;
-   color: #adadad;
-   cursor: pointer;
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize.SeasonGiftingRowCrown {
+   color: #ffb914;
+   font-size: 1.1rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:focus-visible,
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowPrize:hover {
+   background-color: hsla(0, 0%, 100%, .12)
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRow .SeasonGiftingRowCape {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L290-L323` → after: `L824-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L824-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/262.css#L824-L872) · [Before (L290-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/262.css#L290-L323)

```diff
-   font: inherit;
-   font-size: max(1.1rem, 13px);
-   margin-top: .75rem;
-   padding: 0;
-   text-decoration: underline
- }
- 
- @media(pointer:coarse) {
-   .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupAllBenefits {
-     box-sizing: border-box;
-     margin-top: 0;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- ... (18 more removed lines; see GitHub link above)
+   height: 1.25rem;
+   image-rendering: pixelated;
+   object-fit: contain;
+   width: 1.25rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingOwnRow {
+   margin-top: auto;
+   min-height: 2.5rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingOwnRow.SeasonGiftingOwnRowPinned {
+   background-color: #2e3a66;
+   background-image: linear-gradient(rgba(255, 185, 20, .15), rgba(255, 185, 20, .15));
+   bottom: 0;
+   position: sticky;
+ ... (33 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L325-L327` → after: `L874-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L874-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/262.css#L874-L888) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/262.css#L325-L327)

```diff
-   font-size: 1.1rem;
-   margin: .5rem 0 0
- }
+   font-size: .85rem
+ }
+ 
+ .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRowGemsHidden {
+   color: #d2d2d2;
+   flex-shrink: 0
+ }
+ 
+ @media(max-width:700px)and (orientation:portrait) {
+   .SeasonGifting .SeasonGiftingLeaderboard .SeasonGiftingRows {
+     grid-auto-flow: row;
+     grid-template-columns: minmax(0, 1fr);
+     grid-template-rows: none
+   }
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/263.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/263.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8)

#### 1. `bundles/preprod.bloxd.io/chunks/css/263.css` (Changed code · before: `L100-L178` → after: `L100-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8) · [After (L100-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/263.css#L100-L141) · [Before (L100-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/263.css#L100-L178)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
-   animation: lobbyPromoIn .28s cubic-bezier(.2, 1.4, .4, 1) both;
-   background: #171d33;
-   border: .3rem solid var(--lobbyPromoTier, #f38ab6);
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   box-sizing: border-box;
-   max-height: calc(100dvh - 2rem);
-   overflow-x: hidden;
-   overflow-y: auto;
-   padding: 0
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
-     box-sizing: border-box;
-     max-width: none;
- ... (63 more removed lines; see GitHub link above)
+ .GameBackgroundScreen.GemsBoughtScreen {
+   z-index: 22
+ }
+ 
+ .GemsBought {
+   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-100 -100 200 200%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%270.15%27 stop-color=%27rgb%28147,141,233%29%27  … [truncated]
+   --pileGlow: rgba(243, 138, 182, .18);
+   --ring: #6b62e1;
+   color: #fff;
+   inset: 0;
+   overflow: hidden;
+   position: fixed;
+   text-align: center;
+   -webkit-user-select: none;
+   user-select: none
+ }
+ ... (26 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/263.css` (Changed code · before: `L180-L205` → after: `L143-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8) · [After (L143-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/263.css#L143-L172) · [Before (L180-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/263.css#L180-L205)

```diff
-   right: .5rem;
-   top: .5rem;
-   z-index: 2
- }
- 
- .LobbyPromo .LobbyPromoArt {
-   align-items: flex-end;
-   background: radial-gradient(ellipse 70% 55% at 50% 100%, rgba(255, 146, 43, .75) 0, rgba(231, 49, 49, .45) 45%, transparent 75%), radial-gradient(circle at 50% 40%, #450f0f 0, #111626 75%);
-   contain: layout paint;
-   display: flex;
-   flex: 0 0 45%;
-   justify-content: center;
-   min-height: 22rem;
-   overflow: hidden;
-   position: relative
- }
- ... (10 more removed lines; see GitHub link above)
+   top: 40%;
+   translate: -50% -50%;
+   width: min(46vmin, 17rem)
+ }
+ 
+ .GemsBought .GemsBoughtRays {
+   background: var(--rays) center/100% 100%;
+   height: 260%;
+   left: 50%;
+   opacity: 0;
+   position: absolute;
+   top: 50%;
+   translate: -50% -50%;
+   width: 260%
+ }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/263.css` (Changed code · before: `L208-L227` → after: `L175-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8) · [After (L175-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/263.css#L175-L214) · [Before (L208-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/263.css#L208-L227)

```diff
-   top: 45%;
-   translate: -50% -50%;
-   width: 150%
- }
- 
- @media(prefers-reduced-motion:no-preference)and (pointer:fine) {
-   .LobbyPromo .LobbyPromoGlow {
-     animation-duration: 40s;
-     animation-iteration-count: infinite;
-     animation-name: spinningRays;
-     animation-timing-function: linear
-   }
- }
- 
- .LobbyPromo .LobbyPromoFigure {
-   filter: drop-shadow(0 0 .8rem rgba(255, 146, 43, .7));
- ... (4 more removed lines; see GitHub link above)
+   top: 50%
+ }
+ 
+ .GemsBought .GemsBoughtShard {
+   height: 1.6rem;
+   left: 0;
+   margin: -.8rem 0 0 -.8rem;
+   position: absolute;
+   rotate: var(--angle);
+   top: 0;
+   width: 1.6rem
+ }
+ 
+ .GemsBought .GemsBoughtShard .PremiumCurrencyIcon {
+   display: block;
+   height: 100%;
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/263.css` (Changed code · before: `L230-L263` → after: `L240-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8) · [After (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/263.css#L240-L244) · [Before (L230-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/263.css#L230-L263)

```diff
-   -webkit-user-select: none;
-   user-select: none
- }
- 
- @media(prefers-reduced-motion:no-preference) {
-   .LobbyPromo .LobbyPromoFigure {
-     animation: lobbyPromoFloat 3s ease-in-out infinite
-   }
- }
- 
- .LobbyPromo .LobbyPromoInfo {
-   align-items: flex-start;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   gap: .75rem;
- ... (18 more removed lines; see GitHub link above)
+   text-shadow: -2px -2px 0 #b3820e, -2px -1px 0 #b3820e, -2px 0 0 #b3820e, -2px 1px 0 #b3820e, -2px 2px 0 #b3820e, -1px -2px 0 #b3820e, -1px -1px 0 #b3820e, -1px 0 0 #b3820e, -1px 1px 0 #b3820e, -1px 2px 0 #b3820e, 0 -2px 0 #b3820e, 0 -1px 0 #b3820e, 0 0 0 #b3820e, 0 1px 0 #b3820 … [truncated]
+ }
+ 
+ .GemsBought .GemsBoughtAmount .svg-inline--fa,
+ .GemsBought .GemsBoughtAmount.svg-inline--fa {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/263.css` (Changed code · before: `L267-L269` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/263.css#L248-L250) · [Before (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/263.css#L267-L269)

```diff
- .LobbyPromo .LobbyPromoName .svg-inline--fa path:only-of-type,
- .LobbyPromo .LobbyPromoName.svg-inline--fa path:only-of-type {
-   stroke: #171d33;
+ .GemsBought .GemsBoughtAmount .svg-inline--fa path:only-of-type,
+ .GemsBought .GemsBoughtAmount.svg-inline--fa path:only-of-type {
+   stroke: #b3820e;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/263.css` (Changed code · before: `L275-L385` → after: `L256-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3ad0f307fee0ac5c73e82e3218e1da6b04b076254ed81a6ff1814dd4d801ace8) · [After (L256-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/263.css#L256-L623) · [Before (L275-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/263.css#L275-L385)

```diff
- .LobbyPromo .LobbyPromoPerks {
-   justify-content: flex-start
- }
- 
- .LobbyPromo .LobbyPromoBuy {
-   align-self: stretch;
-   margin-top: .5rem
- }
- 
- .LobbyPromo .LobbyPromoBuy .GoldButton {
-   font-size: max(1.9rem, 18px);
-   min-height: max(3.75rem, 52px)
- }
- 
- .LobbyPromo .LobbyPromoBuy .GoldButton .ButtonClip {
-   overflow: hidden;
- ... (95 more removed lines; see GitHub link above)
+ .GemsBought .GemsBoughtAmount {
+   opacity: 0
+ }
+ 
+ .GemsBought .GemsBoughtAmount .PremiumCurrencyIcon {
+   height: 3rem;
+   width: 3rem
+ }
+ 
+ .GemsBought .GemsBoughtAmountFlash {
+   background: radial-gradient(closest-side, var(--pileGlow), transparent);
+   inset: -40% -15%;
+   opacity: 0;
+   position: absolute;
+   z-index: -1
+ }
+ ... (352 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/265.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/265.css` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75)

#### 1. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L1-L2346` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L1-L2) · [Before (L1-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L1-L2346)

```diff
- .FloatingActions {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   height: auto;
-   overflow: hidden;
-   position: fixed;
-   z-index: 3998
- }
- 
- .FloatingActions .FloatingAction {
-   align-items: center;
-   color: #fff;
-   display: flex;
-   gap: .5rem;
-   padding: .8rem;
- ... (2330 more removed lines; see GitHub link above)
+ .GameBackgroundScreen.GiftOpeningScreen {
+   z-index: 17
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2349-L2350` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L5-L9) · [Before (L2349-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2349-L2350)

```diff
- .CodeEditorLight .WorldPanel .WorldPanelCoordinates .WorldPanelCoordsName {
-   color: #1e66f5
+ .GiftOpening {
+   color: #fff;
+   inset: 0;
+   overflow: hidden;
+   position: fixed
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2353-L2355` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L12-L16) · [Before (L2353-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2353-L2355)

```diff
- .CodeEditorMainArea.WorldCovers>.CodeEditorCentre>:not(.Covers),
- .CodeEditorMainArea.WorldCovers>:not(.Covers, .CodeEditorCentre, .PanelDockGuides) {
-   visibility: hidden
+ .GiftOpening .GiftOpeningBackdrop {
+   animation: fadeIn .3s ease-out;
+   background: radial-gradient(circle at 50% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%);
+   inset: 0;
+   position: absolute
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2358-L2361` → after: `L19-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L19-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L19-L31) · [Before (L2358-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2358-L2361)

```diff
- @media(max-width:900px) {
-   .CodeEditorMainArea.WorldCoversWhenNarrow>:not(.CoversWhenNarrow) {
-     visibility: hidden
-   }
+ .GiftOpening .GiftOpeningRays {
+   background: repeating-conic-gradient(from 0deg, color-mix(in srgb, var(--gift-tier) 45%, transparent) 0deg 7deg, transparent 7deg 30deg);
+   height: 90vmax;
+   left: 50%;
+   -webkit-mask-image: radial-gradient(closest-side, #000 0, rgba(0, 0, 0, .5) 42%, transparent 100%);
+   mask-image: radial-gradient(closest-side, #000 0, rgba(0, 0, 0, .5) 42%, transparent 100%);
+   opacity: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 50%;
+   transition: opacity .4s ease-out;
+   translate: -50% -50%;
+   width: 90vmax
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2364-L2371` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L34-L38) · [Before (L2364-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2364-L2371)

```diff
- .CodeEditorBg.WorldTouchControl,
- .CodeEditorBg.WorldTouchControl .CodeEditorCentre,
- .CodeEditorBg.WorldTouchControl .CodeEditorDock,
- .CodeEditorBg.WorldTouchControl .CodeEditorMainArea,
- .CodeEditorBg.WorldTouchControl .DockedWorld,
- .CodeEditorBg.WorldTouchControl .HoldsWorld,
- .CodeEditorBg.WorldTouchControl .WorldPanel {
-   pointer-events: none
+ .GiftOpening.GiftOpeningPhase_card .GiftOpeningRays,
+ .GiftOpening.GiftOpeningPhase_done .GiftOpeningRays,
+ .GiftOpening.GiftOpeningPhase_reveal .GiftOpeningRays {
+   animation: giftOpeningRaysTurn 5s cubic-bezier(.2, .6, .3, 1) both;
+   opacity: 1
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2374-L2382` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L41-L44) · [Before (L2374-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2374-L2382)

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
+ .GiftOpening.GiftOpeningPhase_card .GiftOpeningRays:after,
+ .GiftOpening.GiftOpeningPhase_done .GiftOpeningRays:after,
+ .GiftOpening.GiftOpeningPhase_reveal .GiftOpeningRays:after {
+   animation: giftOpeningRaysTurnBack 5s cubic-bezier(.2, .6, .3, 1) both
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2385-L2393` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L47-L50) · [Before (L2385-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2385-L2393)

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
+ .GiftOpening.GiftOpeningPhase_card.GiftOpeningTier1 .GiftOpeningRays,
+ .GiftOpening.GiftOpeningPhase_done.GiftOpeningTier1 .GiftOpeningRays,
+ .GiftOpening.GiftOpeningPhase_reveal.GiftOpeningTier1 .GiftOpeningRays {
+   opacity: .5
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2396-L2405` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L53-L57) · [Before (L2396-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2396-L2405)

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
+ .GiftOpening.GiftOpeningTier3 .GiftOpeningRays:after {
+   background: repeating-conic-gradient(from 15deg, rgba(255, 240, 200, .22) 0deg 3deg, transparent 3deg 22deg);
+   content: "";
+   inset: 0;
+   position: absolute
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2408-L2410` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L60-L67) · [Before (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2408-L2410)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader .CodeEditorConsoleTitle {
-   font-size: 1.1rem;
-   font-weight: 700
+ .GiftOpening .GiftOpeningStage {
+   height: min(80vmin, 31rem);
+   left: 50%;
+   pointer-events: none;
+   position: absolute;
+   top: 52%;
+   transform: translate(-50%, -50%);
+   width: min(62vmin, 24rem)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2413-L2414` → after: `L70-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L70-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L70-L74) · [Before (L2413-L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2413-L2414)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader {
-   flex-wrap: wrap
+ .GiftOpening .GiftOpeningCharacter {
+   inset: 0;
+   opacity: 0;
+   position: absolute;
+   transform-origin: 50% 85%
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2417-L2418` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L77-L80) · [Before (L2417-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2417-L2418)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader .CodeEditorConsoleTitle {
-   flex: 1 1
+ .GiftOpening .GiftOpeningCharacter .CharCustomisationPreview {
+   height: 100%;
+   outline: none;
+   width: 100%
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2421-L2422` → after: `L83-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L83-L90) · [Before (L2421-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2421-L2422)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader .CodeEditorConsoleButton {
-   font-size: 1rem
+ .GiftOpening .GiftOpeningCharacter .GiftOpeningHead {
+   aspect-ratio: 1;
+   font-size: calc(min(62vmin, 24rem)*.45/1.5);
+   left: 50%;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   width: 45%
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2425` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L93) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2425)

```diff
- .CodeEditorConsolePanel .CodeEditorConsoleHeader .CodeEditorConsoleButton .ButtonBody {
+ .GiftOpening .GiftOpeningBadge {
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2428-L2450` → after: `L98-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L98-L104) · [Before (L2428-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2428-L2450)

```diff
-   gap: .35rem;
-   line-height: 1;
-   padding: .3rem .7rem
- }
- 
- .CodeEditorConsolePanel .CodeEditorConsoleFilters {
-   border-bottom: 1px solid #313244;
-   display: flex;
-   font-size: .9rem;
-   padding: .4rem .8rem
- }
- 
- .CodeEditorConsolePanel .CodeEditorConsoleEmpty {
-   color: #a6adc8;
-   flex: 1 1;
-   padding: .8rem
- ... (7 more removed lines; see GitHub link above)
+   font-size: 1.6rem;
+   height: 3.2rem;
+   justify-content: center;
+   position: absolute;
+   right: 8%;
+   top: 12%;
+   width: 3.2rem
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2453-L2461` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L107-L110) · [Before (L2453-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2453-L2461)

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
+ .GiftOpening .GiftOpeningBadge img,
+ .GiftOpening .GiftOpeningBadge svg {
+   height: 2rem;
+   width: 2rem
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2464-L2469` → after: `L113-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L113-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L113-L118) · [Before (L2464-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2464-L2469)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRunDivider {
-   background-color: #181825;
-   border-bottom: 1px solid #313244;
-   color: #a6adc8;
-   font-weight: 700;
-   padding: .3rem .8rem
+ .GiftOpening .GiftOpeningBox {
+   bottom: 2%;
+   font-size: min(20vmin, 8rem);
+   left: 50%;
+   position: absolute;
+   transform: translateX(-50%)
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2472-L2473` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L121-L122) · [Before (L2472-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2472-L2473)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRunDivider.ConsoleRunFailed {
-   color: #f38ba8
+ .GiftOpening .GiftOpeningBox.GiftOpeningBoxIdle .GiftBoxBody {
+   animation: giftOpeningBob 1.2s ease-in-out infinite
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2476-L2478` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L125-L126) · [Before (L2476-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2476-L2478)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow {
-   border-bottom: 1px solid #313244;
-   padding: .3rem .8rem
+ .GiftOpening .GiftOpeningBox.GiftOpeningBoxIdle .GiftBoxSeam {
+   animation: giftOpeningSeamBreathe 1.25s ease-in-out infinite
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2481-L2485` → after: `L129-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L129-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L129-L140) · [Before (L2481-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2481-L2485)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowMain {
-   align-items: baseline;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .2rem .5rem
+ .GiftOpening .GiftOpeningBeam {
+   background: linear-gradient(to top, #fff, var(--gift-tier) 25%, transparent);
+   bottom: calc(2% + min(20vmin, 8rem)*.8);
+   filter: blur(.4rem);
+   height: 120%;
+   left: 50%;
+   mix-blend-mode: screen;
+   opacity: 0;
+   position: absolute;
+   transform: translateX(-50%) scaleY(0);
+   transform-origin: 50% 100%;
+   width: calc(min(20vmin, 8rem)*.9)
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2488-L2489` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L143-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L143-L154) · [Before (L2488-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2488-L2489)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowCallback {
-   color: #a6adc8
+ .GiftOpening .GiftOpeningRing {
+   border: .25rem solid var(--gift-tier);
+   border-radius: 50%;
+   bottom: calc(2% + min(20vmin, 8rem)*.75);
+   box-shadow: 0 0 1rem var(--gift-tier), inset 0 0 1rem var(--gift-tier);
+   height: calc(min(20vmin, 8rem)*1.4);
+   left: 50%;
+   opacity: 0;
+   position: absolute;
+   transform: translate(-50%, -50%) scale(.2);
+   transform-origin: 50% 50%;
+   width: calc(min(20vmin, 8rem)*1.4)
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2492-L2494` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L157-L163) · [Before (L2492-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2492-L2494)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowText {
-   flex: 1 1 10rem;
-   white-space: pre-wrap
+ .GiftOpening .GiftOpeningFx {
+   height: 100%;
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   visibility: hidden;
+   width: 100%
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2497-L2500` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L166-L171) · [Before (L2497-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2497-L2500)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowCount {
-   background-color: #313244;
-   font-size: .8rem;
-   padding: 0 .3rem
+ .GiftOpening .GiftOpeningFlash {
+   background: #fff;
+   inset: 0;
+   opacity: 0;
+   pointer-events: none;
+   position: absolute
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2503-L2505` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L174-L175) · [Before (L2503-L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2503-L2505)

```diff
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowDetails,
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowLine {
-   background: none;
+ .GiftOpening .GiftOpeningTap {
+   background: transparent;
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2511-L2556` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L178-L179) · [Before (L2511-L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2511-L2556)

```diff
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-decoration: underline;
-   text-shadow: inherit;
-   text-transform: inherit
- }
- 
- .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowRaw {
-   color: #a6adc8;
-   font: inherit;
-   margin: .3rem 0 0;
-   white-space: pre-wrap
- ... (30 more removed lines; see GitHub link above)
+   inset: 0;
+   position: absolute
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2559-L2563` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L182) · [Before (L2559-L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2559-L2563)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRunDivider {
-   background-color: #e6e9ef;
-   border-bottom-color: #ccd0da;
-   color: #6c6f85
- }
+ @media(max-height:520px)and (min-aspect-ratio:4/3) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2565-L2567` → after: `L184-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L184-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L184-L187) · [Before (L2565-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2565-L2567)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRunDivider.ConsoleRunFailed {
-   color: #d20f39
- }
+   .GiftOpening .GiftOpeningRays,
+   .GiftOpening .GiftOpeningStage {
+     left: 34%
+   }
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2569-L2570` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L189-L191) · [Before (L2569-L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2569-L2570)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow {
-   border-bottom-color: #ccd0da
+   .GiftOpening .GiftOpeningBackdrop {
+     background: radial-gradient(circle at 34% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%)
+   }
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2573-L2576` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L194) · [Before (L2573-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2573-L2576)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowCallback,
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowRaw {
-   color: #6c6f85
- }
+ @media(max-aspect-ratio:3/4) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2578-L2579` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L196-L199) · [Before (L2578-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2578-L2579)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowCount {
-   background-color: #ccd0da
+   .GiftOpening .GiftOpeningRays,
+   .GiftOpening .GiftOpeningStage {
+     top: 44%
+   }
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2582-L2585` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L202) · [Before (L2582-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2582-L2585)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowDetails,
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow .ConsoleRowLine {
-   color: #1e66f5
- }
+ @media(prefers-reduced-motion:reduce) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2587-L2588` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L204-L209) · [Before (L2587-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2587-L2588)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowError .ConsoleRowText {
-   color: #d20f39
+   .GiftOpening .GiftOpeningBox .GiftBoxBody,
+   .GiftOpening .GiftOpeningBox .GiftBoxSeam,
+   .GiftOpening .GiftOpeningRays,
+   .GiftOpening .GiftOpeningRays:after {
+     animation: none !important
+   }
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2591-L2592` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L212-L215) · [Before (L2591-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2591-L2592)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowNotice .ConsoleRowText {
-   color: #6c6f85
+ @keyframes giftOpeningBob {
+   50% {
+     transform: translateY(-3px)
+   }
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2595-L2596` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L218-L221) · [Before (L2595-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2595-L2596)

```diff
- .CodeEditorLight .CodeEditorConsolePanel .ConsoleListView .ConsoleRow.ConsoleRowResult .ConsoleRowText {
-   color: #40a02b
+ @keyframes giftOpeningSeamBreathe {
+   50% {
+     opacity: .18
+   }
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2599-L2603` → after: `L224-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L224-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L224-L227) · [Before (L2599-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2599-L2603)

```diff
- .CodeEditorPaneSwitch {
-   align-self: center;
-   display: none;
-   margin-left: .8rem;
-   pointer-events: auto
+ @keyframes giftOpeningRaysTurn {
+   to {
+     rotate: 50deg
+   }
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2606-L2608` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L230-L232) · [Before (L2606-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2606-L2608)

```diff
- @media(max-width:900px) {
-   .CodeEditorPaneSwitch {
-     display: flex
+ @keyframes giftOpeningRaysTurnBack {
+   to {
+     rotate: -100deg
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2711-L2713` → after: `L335-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L335-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L335-L343) · [Before (L2711-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2711-L2713)

```diff
- .CodeEditorWindowsMenu {
-   flex-shrink: 0;
-   position: relative
+ .GiftOpening .GiftOpeningTitle {
+   animation: giftOpeningSlideIn .35s ease-out both;
+   font-size: 1.5rem;
+   left: 50%;
+   position: absolute;
+   text-align: center;
+   top: max(6vh, 2.5rem);
+   transform: translateX(-50%);
+   width: min(90vw, 30rem)
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2716-L2717` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L346-L348) · [Before (L2716-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2716-L2717)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsCaret {
-   margin-left: .5em
+ .GiftOpening .GiftOpeningTitle .GiftOpeningIntroMessage {
+   font-size: 1.2rem;
+   margin-top: .5rem
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2720-L2727` → after: `L351-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L351-L355) · [Before (L2720-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2720-L2727)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList {
-   bottom: calc(100% + .5rem);
-   color: #fff;
-   display: flex;
-   flex-direction: column;
-   left: 0;
-   min-width: 13rem;
-   padding: .4rem 0;
+ .GiftOpening .GiftOpeningHint {
+   animation: fadeIn .3s ease-out both, giftOpeningPulse 1.25s ease-in-out .3s infinite;
+   bottom: max(10vh, 4rem);
+   font-size: 1.3rem;
+   left: 50%;
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2729` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L357) · [Before (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2729)

```diff
-   z-index: 600
+   transform: translateX(-50%)
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2732-L2735` → after: `L360-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L360-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L360-L387) · [Before (L2732-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2732-L2735)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry {
-   align-items: center;
-   cursor: pointer;
-   display: flex;
+ .GiftOpening .GiftOpeningCard {
+   bottom: max(15vh, 6.5rem);
+   left: 50%;
+   opacity: 0;
+   pointer-events: none;
+   position: absolute;
+   text-align: center;
+   transform: translate(-50%, 1.5rem);
+   transition: opacity .3s ease-out, transform .3s ease-out;
+   width: min(90vw, 26rem)
+ }
+ 
+ .GiftOpening .GiftOpeningCard.GiftOpeningCardShown {
+   opacity: 1;
+   transform: translate(-50%)
+ }
+ ... (12 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2737-L2739` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L389) · [Before (L2737-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2737-L2739)

```diff
-   gap: .75rem;
-   padding: .5rem 1rem;
-   white-space: nowrap
+   margin-top: .3rem
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2742-L2746` → after: `L392-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L392-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L392-L398) · [Before (L2742-L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2742-L2746)

```diff
- @media(hover:hover) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry:hover {
-     background-color: #3c4b68;
-     color: #ffb914
-   }
+ .GiftOpening .GiftOpeningSkip {
+   font-size: 1.1rem;
+   min-height: 44px;
+   min-width: 44px;
+   position: absolute;
+   right: max(2vw, .75rem);
+   top: calc(max(2vh, .75rem) + var(--boxOffset, 0px))
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2749-L2751` → after: `L401-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L401-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L401-L446) · [Before (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2749-L2751)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry.pad-focused {
-   background-color: #3c4b68;
-   color: #ffb914
+ .GiftOpening .GiftOpeningButtons {
+   grid-gap: 1rem;
+   animation: giftOpeningSlideIn .3s ease-out both;
+   bottom: max(5vh, 1.5rem);
+   display: grid;
+   gap: 1rem;
+   grid-auto-columns: minmax(9rem, 1fr);
+   grid-auto-flow: column;
+   left: 50%;
+   max-width: calc(100vw - 2rem);
+   position: absolute;
+   transform: translateX(-50%);
+   width: max-content
+ }
+ 
+ .GiftOpening .GiftOpeningButtons .GiftOpeningButton {
+ ... (30 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2754-L2757` → after: `L449-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L449-L451) · [Before (L2754-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2754-L2757)

```diff
- @media(hover:none) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry:active {
-     background-color: #3c4b68;
-     color: #ffb914
+ @media(prefers-reduced-motion:reduce) {
+   .GiftOpening .GiftOpeningHint {
+     animation: none
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2761-L2762` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L455-L459) · [Before (L2761-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2761-L2762)

```diff
- .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry .CodeEditorWindowName {
-   flex: 1 1
+ @keyframes giftOpeningSlideIn {
+   0% {
+     opacity: 0;
+     translate: 0 .75rem
+   }
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/265.css` (Changed code · before: `L2765-L2767` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b6781c840b27104083a3d1f5b85a3c039ab61bbffaf0ed0bde4943554ff93a75) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/265.css#L462-L464) · [Before (L2765-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/265.css#L2765-L2767)

```diff
- @media(max-width:900px) {
-   .CodeEditorWindowsMenu .CodeEditorWindowsList .CodeEditorWindowEntry.CodeEditorWorldEntry {
-     display: none
+ @keyframes giftOpeningPulse {
+   50% {
+     opacity: .55
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/266.css` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/css/266.css` (204 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad)

#### 1. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L1-L2` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L1-L3) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L1-L2)

```diff
- html.EverythingMenuShown {
-   overscroll-behavior: none
+ .TeamRaceTeam-sun {
+   --team: #b3820e;
+   --team-light: #ffd572
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L5-L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L6-L8) · [Before (L5-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L5-L6)

```diff
- html.EverythingMenuCoversPage>body {
-   overflow: hidden
+ .TeamRaceTeam-moon {
+   --team: #463bd9;
+   --team-light: #d2d2d2
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9-L17` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L11-L12) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9-L17)

```diff
- .EverythingMenuContainer {
-   align-items: center;
-   display: flex;
-   height: 100vh;
-   height: 100dvh;
-   justify-content: space-between;
-   position: fixed;
-   width: 100vw;
-   z-index: 16
+ .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.TeamRacePopup:not(.TeamRacePopupWide) .PremiumCurrencyPurchase {
+   width: 46rem
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L20-L21` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L15-L16) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L20-L21)

```diff
- .EverythingMenuContainer.EverythingMenuOverLoadingScreen {
-   z-index: 19
+ .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.TeamRacePopupWide .PremiumCurrencyPurchase {
+   width: 56rem
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L24-L28` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L19-L24) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L24-L28)

```diff
- .EverythingMenuContainer.EverythingMenuWorldTouchControl,
- .EverythingMenuContainer.EverythingMenuWorldTouchControl .EverythingMenu,
- .EverythingMenuContainer.EverythingMenuWorldTouchControl .EverythingMenuBody,
- .EverythingMenuContainer.EverythingMenuWorldTouchControl .GameBackgroundScreen {
-   pointer-events: none
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceIcon {
+   flex: none;
+   height: 16px;
+   image-rendering: pixelated;
+   vertical-align: -2px;
+   width: 16px
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L31-L32` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L27-L30) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L31-L32)

```diff
- .EverythingMenuContainer.EverythingMenuWorldTouchControl .EverythingMenuBar {
-   pointer-events: auto
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceIcon.TeamRaceIconLarge {
+   height: 32px;
+   vertical-align: middle;
+   width: 32px
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L35-L37` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L33-L36) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L35-L37)

```diff
- .EverythingMenuContainer {
-   contain: layout style paint;
-   isolation: isolate
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceTeamName {
+   color: var(--team-light);
+   font-weight: 900;
+   white-space: nowrap
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L40-L41` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L39-L40) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L40-L41)

```diff
- .EverythingMenuContainer .EverythingMenu {
-   align-items: flex-start;
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHead {
+   align-items: center;
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L43-L51` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L42-L44) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L43-L51)

```diff
-   flex-direction: column;
-   height: 100vh;
-   height: 100dvh;
-   justify-content: center;
-   width: 100vw
- }
- 
- .EverythingMenuContainer .EverythingMenu.EverythingMenuWithBar {
-   --menuBarBottom: calc(max(var(--notchTop), 0.6rem, 10px) + 4.6rem + 1px)
+   flex-wrap: wrap;
+   gap: .4rem 1rem;
+   justify-content: center
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L54-L56` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L47-L49) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L54-L56)

```diff
- @media(max-width:600px) {
-   .EverythingMenuContainer .EverythingMenu.EverythingMenuWithBar {
-     --menuBarBottom: calc(max(var(--notchTop), 0.6rem, 10px) + max(4rem, 48px) + 0.6rem + 1px)
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHead {
+     flex-direction: column
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L60-L62` → after: `L53-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L53-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L53-L61) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L60-L62)

```diff
- .EverythingMenuContainer .EverythingMenu {
-   --menuCornerTop: max(var(--notchTop), 0.6rem, 10px);
-   --menuCornerBottom: calc(max(var(--notchTop), 0.6rem, 10px) + 4rem)
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceClock {
+   --boxBackground: #171d33;
+   align-items: center;
+   display: inline-flex;
+   font-size: 1.2rem;
+   font-weight: 900;
+   gap: .4rem;
+   padding: .15rem .6rem;
+   white-space: nowrap
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L65-L68` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L64-L67) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L65-L68)

```diff
- @media(max-width:600px) {
-   .EverythingMenuContainer .EverythingMenu {
-     --menuCornerBottom: calc(max(var(--notchTop), 0.6rem, 10px) + max(4rem, 48px))
-   }
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceClock svg {
+   color: #ffb914;
+   height: .95em;
+   width: .95em
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L71-L85` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L70-L72) · [Before (L71-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L71-L85)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar {
-   align-items: center;
-   background-color: #1d2540;
-   border-bottom: 1px solid #101010;
-   box-sizing: border-box;
-   color: #fff;
-   display: flex;
-   gap: 1rem;
-   height: var(--menuBarBottom);
-   left: 0;
-   padding: max(var(--notchTop), .6rem, 10px) calc(var(--notchRight) + max(1rem, 14px)) .6rem calc(var(--notchLeft) + max(1rem, 14px));
-   position: absolute;
-   right: 0;
-   top: 0;
-   z-index: 3
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceOver {
+   color: #d2d2d2;
+   font-size: 1.2rem
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L88-L93` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L75-L79) · [Before (L88-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L88-L93)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart,
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart .EverythingMenuBarPage {
-   align-items: center;
-   display: flex;
-   flex: 1 1;
-   gap: 1rem
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceKicker {
+   color: #d2d2d2;
+   font-size: 1.3rem;
+   padding-inline: 6.24rem;
+   text-align: center
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L96-L99` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L82-L83) · [Before (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L96-L99)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart .EverythingMenuBarPage {
-   contain: inline-size;
-   min-width: 0;
-   width: 0
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceOwnTeam {
+   color: var(--team-light)
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L102-L103` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L86-L88) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L102-L103)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart .EverythingMenuBarPage:empty {
-   display: none
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceLine {
+   font-size: 1.5rem;
+   text-align: center
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L106-L111` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L91-L93) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L106-L111)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarTabs,
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .MenuPageTabs {
-   align-self: stretch;
-   flex: 0 1 auto;
-   margin-bottom: -.6rem;
-   min-width: 0
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceMuted {
+   color: #d2d2d2;
+   font-size: 1.35rem
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L114-L115` → after: `L96-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L96-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L96-L104) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L114-L115)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarTabs {
-   display: flex
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHyperLine {
+   align-items: center;
+   color: #adadad;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: max(1.15rem, 12px);
+   font-weight: 400;
+   justify-content: center;
+   text-align: center
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L118-L119` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L107-L108) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L118-L119)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarTabs:empty {
-   display: none
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHyperLine.HyperRankOneOff {
+   gap: 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L122` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L111-L112) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L122)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarControls {
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceMostWins {
+   align-items: center;
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L124-L132` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L114-L115) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L124-L132)

```diff
-   flex: 1 1;
-   gap: 1rem;
-   justify-content: flex-end;
-   margin-left: auto;
-   min-width: max-content
- }
- 
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarTabs:empty+.EverythingMenuBarControls {
-   flex-grow: 0
+   justify-content: center;
+   margin-top: -.4rem
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L135-L138` → after: `L118-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L118-L122) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L135-L138)

```diff
- @media(max-width:600px) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuBarStart {
-     display: contents
-   }
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceLostBadge {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L141-L148` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L125-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L125-L129) · [Before (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L141-L148)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarCornerOnly {
-   background: none;
-   border-bottom: none;
-   height: auto;
-   left: auto;
-   padding-bottom: 0;
-   padding-left: 0;
-   pointer-events: none
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .2rem
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L151-L153` → after: `L132-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L132-L136) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L151-L153)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarCornerOnly .EverythingMenuBarStart,
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarCornerOnly .EverythingMenuBarTabs {
-   display: none
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .TeamRaceRevealEmblem {
+   animation: newPlayerDealStamp .5s cubic-bezier(.2, .9, .3, 1) .15s backwards;
+   display: flex;
+   padding: .4rem;
+   position: relative
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L156-L157` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L139-L142) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L156-L157)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar.EverythingMenuBarCornerOnly .EverythingMenuBarControls {
-   pointer-events: auto
+ @media(prefers-reduced-motion:reduce) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .TeamRaceRevealEmblem {
+     animation: none
+   }
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L160-L164` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L145-L146) · [Before (L160-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L160-L164)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuDiscordExit {
-   flex-shrink: 0;
-   font-size: 1.6rem;
-   height: 4rem;
-   width: 13rem
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .PremiumCurrencyPurchaseTitle {
+   animation: newPlayerDealRise .35s cubic-bezier(.2, .9, .3, 1) .45s backwards
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L167-L171` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L149-L151) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L167-L171)

```diff
- @media(max-width:600px) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuDiscordExit {
-     height: max(4rem, 48px);
-     min-width: 9rem;
-     width: min-content
+ @media(prefers-reduced-motion:reduce) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal .PremiumCurrencyPurchaseTitle {
+     animation: none
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L174-L175` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L155-L158) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L174-L175)

```diff
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuBar .EverythingMenuDiscordExit .ButtonBody {
-     white-space: normal
+ @media(orientation:landscape)and (max-height:500px) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceReveal {
+     flex-direction: row;
+     justify-content: center
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L179-L180` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L162-L165) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L179-L180)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone {
-   cursor: pointer;
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceYou {
+   align-items: center;
+   background: #3c4b68;
+   border: 1px solid #101010;
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L182-L196` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L167-L171) · [Before (L182-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L182-L196)

```diff
-   height: 4rem;
-   padding: max(1rem, 14px) max(1rem, 14px) 0 0;
-   position: absolute;
-   right: var(--notchRight);
-   top: var(--notchTop);
-   width: 7rem;
-   z-index: 3
- }
- 
- @media(pointer:coarse) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+   flex-wrap: wrap;
+   font-size: 1.4rem;
+   gap: .4rem 1rem;
+   justify-content: center;
+   padding: .6rem .8rem
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L199-L203` → after: `L174-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L174-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L174-L179) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L199-L203)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone .EverythingMenuCloseButton {
-   flex-grow: 1;
-   font-size: 2.9rem;
-   min-height: 0;
-   min-width: 0
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceYou .TeamRaceYouScore {
+   align-items: center;
+   display: inline-flex;
+   flex-wrap: wrap;
+   gap: .3rem .5rem;
+   justify-content: center
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L206-L212` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L182-L183) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L206-L212)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone.EverythingMenuCloseButtonInBar,
- .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone.EverythingMenuCloseButtonInSlot {
-   flex-shrink: 0;
-   padding: 0;
-   position: relative;
-   right: 0;
-   top: 0
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceYou .TeamRacePlace {
+   color: var(--team-light)
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L215-L219` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L186-L188) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L215-L219)

```diff
- @media(max-width:600px) {
-   .EverythingMenuContainer .EverythingMenu .EverythingMenuCloseButtonClickZone {
-     height: max(4rem, 48px);
-     width: 5.5rem
-   }
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceYou .TeamRaceStanding {
+   flex-basis: 100%;
+   justify-content: center
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L222` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L191) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L222)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBody {
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceFinalScore {
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L224-L232` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L193-L196) · [Before (L224-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L224-L232)

```diff
-   background-color: rgba(34, 44, 77, var(--everythingMenuBodyBackgroundOpacity));
-   box-sizing: border-box;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   justify-content: center;
-   min-height: 0;
-   padding-right: var(--notchRight);
-   width: 100%
+   display: inline-flex;
+   flex-wrap: wrap;
+   gap: .3rem .5rem;
+   justify-content: center
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L235-L246` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L199-L200) · [Before (L235-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L235-L246)

```diff
- .EverythingMenuContainer .EverythingMenu .EverythingMenuBannerDiv {
-   align-items: center;
-   background-color: #1d2540;
-   box-sizing: border-box;
-   contain: paint;
-   display: flex;
-   flex-shrink: 0;
-   height: calc(min(15vh, 250px) + var(--notchBottom));
-   justify-content: center;
-   padding: 0 var(--notchRight) var(--notchBottom) var(--notchLeft);
-   pointer-events: none;
-   width: 100%
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceFinalScore .TeamRacePlace {
+   color: var(--team-light)
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L249-L251` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L203-L207) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L249-L251)

```diff
- .EverythingMenuContainer .EverythingMenu.EverythingMenuWithAd .EverythingMenuBody {
-   --notchBottom: 0px;
-   --hud-inset-bottom: var(--hud-safe-bottom, 0px)
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceStanding {
+   align-items: center;
+   display: inline-flex;
+   flex-wrap: wrap;
+   font-size: 1.3rem
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L254-L255` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L210-L211) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L254-L255)

```diff
- .EverythingMenuContainer .EverythingMenu:has(.ShopBodyBedwars) .EverythingMenuBannerDivShop {
-   pointer-events: auto
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceLeaderboardLink {
+   font-size: 1.2rem
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L258-L265` → after: `L214-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L214-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L214-L226) · [Before (L258-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L258-L265)

```diff
- .SettingsMenu {
-   box-sizing: border-box;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 0;
-   overflow-y: auto;
-   padding: 2rem 2rem calc(2rem + var(--menuFootClear, 0px))
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceBadge {
+   -webkit-text-stroke: 0;
+   align-items: center;
+   background-color: var(--team-light);
+   border: 1px solid #101010;
+   color: #171d33;
+   display: inline-flex;
+   font-size: 1.1rem;
+   font-weight: 900;
+   gap: .35rem;
+   max-width: 100%;
+   padding: .1rem .5rem;
+   text-shadow: none
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L268-L271` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L229-L230) · [Before (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L268-L271)

```diff
- @media(max-height:500px), (max-width:700px), (orientation:portrait) {
-   .SettingsMenu {
-     padding: 1rem 1rem calc(1rem + var(--menuFootClear, 0px))
-   }
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceAction {
+   font-size: 1.8rem
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L274-L276` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L233-L234) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L274-L276)

```diff
- .SettingsMenu {
-   padding-top: calc(var(--tabbedMenuCornerClear) + 2rem);
-   scroll-padding-top: var(--tabbedMenuCornerClear)
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceResultTitle {
+   animation: newPlayerDealStamp .5s cubic-bezier(.2, .9, .3, 1) .1s backwards
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L279-L281` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L237-L239) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L279-L281)

```diff
- @media(max-height:500px), (max-width:700px), (orientation:portrait) {
-   .SettingsMenu {
-     padding-top: calc(var(--tabbedMenuCornerClear) + 1rem)
+ @media(prefers-reduced-motion:reduce) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceResultTitle {
+     animation: none
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L285-L287` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L243-L244) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L285-L287)

```diff
- .SettingsMenu .SettingsMenuRight {
-   align-self: center;
-   width: min(100%, 48rem)
+ .PremiumCurrencyPurchase.TeamRace.TeamRaceLost .TeamRaceResultTitle {
+   animation: none
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L290-L293` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L247-L250) · [Before (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L290-L293)

```diff
- @media(max-height:500px) {
-   .SettingsMenu .SettingsMenuRight {
-     width: min(100%, 70rem)
-   }
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceActions {
+   align-items: stretch;
+   display: flex;
+   gap: .6rem
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L296-L298` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L253-L254) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L296-L298)

```diff
- .SettingsMenu .SettingsMenuRight {
-   font-size: 1.25rem;
-   position: relative
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceActions .TeamRaceAction {
+   flex: 1 1
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L301-L307` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L257-L259) · [Before (L301-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L301-L307)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   flex-grow: 1;
-   gap: .5rem;
-   width: 100%
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceTabs {
+   align-self: center;
+   display: none
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L310-L345` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L262-L265) · [Before (L310-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L310-L345)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBox {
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
-   background-color: #2e3a66;
- ... (20 more removed lines; see GitHub link above)
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists {
+   gap: 1rem;
+   grid-template-columns: repeat(2, minmax(0, 1fr));
+   padding: 0
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L348` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L268) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L348)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup {
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .TeamRaceListSlot {
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L350-L355` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L270) · [Before (L350-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L350-L355)

```diff
-   flex-direction: column;
-   gap: 0
- }
- 
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox {
-   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12)
+   min-width: 0
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L358-L359` → after: `L273-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L273-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L273-L278) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L358-L359)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:first-of-type {
-   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 .15rem 0 0 hsla(0, 0%, 96%, .12)
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingCardTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1.5rem;
+   gap: .6rem;
+   justify-content: space-between
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L362-L363` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L281-L283) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L362-L363)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:last-of-type {
-   box-shadow: inset .15rem 0 0 0 hsla(0, 0%, 96%, .12), inset -.15rem 0 0 0 hsla(0, 0%, 96%, .12), inset 0 -.15rem 0 0 hsla(0, 0%, 96%, .12)
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingCardTitle .TeamRaceListShare {
+   color: var(--team-light);
+   font-size: 1.3rem
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L366-L367` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L286-L289) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L366-L367)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:only-of-type {
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard {
+   border-top: .3rem solid var(--team);
+   flex-grow: 1;
+   min-width: 0
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L370-L371` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L292-L299) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L370-L371)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:last-of-type) {
-   border-bottom: none
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingRows {
+   grid-auto-flow: row;
+   grid-template-columns: minmax(0, 1fr);
+   grid-template-rows: none;
+   max-height: min(52vh, 30rem);
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding-top: .2rem
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L374-L375` → after: `L302-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L302-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L302-L305) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L374-L375)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox:not(:first-of-type) {
-   border-top: none
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRow {
+   display: flex;
+   flex-direction: column;
+   min-width: 0
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L378-L379` → after: `L308-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L308-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L308-L316) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L378-L379)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingBoxGroup>.SettingBox+.SettingBox:not(.SettingBoxWarning):not(.SettingsBoxWarning) {
-   border-top: 1px solid hsla(0, 0%, 96%, .1)
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowButton {
+   color: inherit;
+   cursor: pointer;
+   font: inherit;
+   letter-spacing: inherit;
+   margin: 0;
+   text-align: left;
+   text-shadow: inherit;
+   width: 100%
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L382-L383` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L319-L324) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L382-L383)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsSliderDiv .rangeslider {
-   margin: 1.25rem 0 .75rem
+ @media(pointer:coarse) {
+   .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L386-L392` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L327-L328) · [Before (L386-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L386-L392)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightInner .SettingsBoxWarning {
-   background-color: #ffb914;
-   border: 1px solid #ffb914;
-   color: #000;
-   font-size: 1rem;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowButton:not(.SeasonGiftingRowOwn) {
+   background: none
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L395-L405` → after: `L331-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L331-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L331-L334) · [Before (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L395-L405)

```diff
- .SettingsMenu .SettingsMenuRight .SettingsMenuRightFooter {
-   background-color: #2e3a66;
-   border-top: 2px solid hsla(0, 0%, 96%, .1);
-   bottom: 0;
-   box-sizing: border-box;
-   display: flex;
-   justify-content: flex-end;
-   padding: .5rem 1rem;
-   position: sticky;
-   width: 100%;
-   z-index: 3
+ @media(hover:hover) {
+   .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowButton:hover {
+     background-color: #394980
+   }
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L408-L409` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L337-L338) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L408-L409)

```diff
- .SettingBoxWithButton {
-   gap: .5rem 1rem
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowButton.pad-focused {
+   background-color: #394980
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L412-L417` → after: `L341-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L341-L344) · [Before (L412-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L412-L417)

```diff
- .SegmentedSettingRow,
- .SettingBoxWithButton {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   justify-content: space-between
+ @media(hover:none) {
+   .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowButton:active {
+     background-color: #394980
+   }
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L420-L421` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L347-L348) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L420-L421)

```diff
- .SegmentedSettingRow {
-   gap: .75rem
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowButton:focus-visible {
+   background-color: #394980
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L424-L426` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L351-L352) · [Before (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L424-L426)

```diff
- .CheckboxContainer {
-   color: #fff;
-   cursor: pointer
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowOpen>.TeamRaceRowButton:not(.SeasonGiftingRowOwn) {
+   border-color: var(--team-light)
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L429-L431` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L355-L357) · [Before (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L429-L431)

```diff
- .CheckboxContainer .CheckboxInputAndText {
-   align-items: center;
-   display: flex
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowBadgePlace>.SeasonGiftingRow:not(.SeasonGiftingRowOwn) {
+   background: radial-gradient(70% 90% at 0 50%, color-mix(in srgb, #ffd572 35%, transparent), transparent 70%), linear-gradient(180deg, color-mix(in srgb, #ffd572 18%, #28335a), #171d33 100%);
+   border-color: color-mix(in srgb, #ffd572 70%, transparent)
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L434-L435` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L360-L361) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L434-L435)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxClickableLabel {
-   display: flex
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowBadgePlace>.SeasonGiftingRow:not(.SeasonGiftingRowOwn) .SeasonGiftingRank {
+   color: #ffd572
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L438-L441` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L364-L365) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L438-L441)

```diff
- .CheckboxContainer .CheckboxInputAndText .CheckboxText {
-   font-size: 1.25rem;
-   margin-left: 1rem;
-   text-align: left
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowBadgePlace>.SeasonGiftingRow:not(.SeasonGiftingRowOwn) .SeasonGiftingRank.TeamRaceMedal {
+   color: #171d33
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L444-L445` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L368-L370) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L444-L445)

```diff
- .SettingsTextInputCircleInfo {
-   margin-left: .7rem
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowLastBadgePlace {
+   border-bottom: .15rem solid color-mix(in srgb, #ffd572 60%, transparent);
+   padding-bottom: .3rem
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L448-L453` → after: `L373-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L373-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L373-L384) · [Before (L448-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L448-L453)

```diff
- .SettingsTextInput {
-   font-size: 1.1rem;
-   margin-top: 1rem;
-   padding: .8rem;
-   text-align: start;
-   width: 25rem
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingRank.TeamRaceMedal {
+   --medal: #ffd572;
+   align-items: center;
+   background: linear-gradient(180deg, var(--medal), color-mix(in srgb, var(--medal) 70%, #171d33));
+   border: 1px solid #101010;
+   color: #171d33;
+   display: inline-flex;
+   height: 1.9rem;
+   justify-content: center;
+   min-width: 0;
+   text-shadow: none;
+   width: 1.9rem
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L456-L457` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L387-L388) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L456-L457)

```diff
- .SliderText {
-   color: #fff
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingRank.TeamRaceMedal.TeamRaceMedal-silver {
+   --medal: #d2d2d2
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L460-L461` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L391-L392) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L460-L461)

```diff
- .SettingsSlider {
-   margin: auto
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingRank.TeamRaceMedal.TeamRaceMedal-bronze {
+   --medal: #ff922b
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L464` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L395) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L464)

```diff
- .SliderHeader {
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowPrize {
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L467-L469` → after: `L401-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L401-L403) · [Before (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L467-L469)

```diff
-   gap: .75rem;
-   justify-content: space-between;
-   min-height: 2rem
+   gap: .6rem;
+   margin: .2rem 0 .3rem;
+   padding: .3rem .5rem
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L472-L474` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L406-L408) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L472-L474)

```diff
- @media(pointer:coarse) {
-   .SliderHeader {
-     min-height: 44px
+ @media(prefers-reduced-motion:reduce) {
+   .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowPrize {
+     animation: none
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L478-L484` → after: `L412-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L412-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L412-L414) · [Before (L478-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L478-L484)

```diff
- .SliderHeader .SliderText {
-   min-width: 0
- }
- 
- .SliderHeader .SecondaryButton {
-   flex-shrink: 0;
-   font-size: 1rem
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowPrize .TeamRaceArt {
+   height: 3.6rem;
+   width: 3.6rem
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L488` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L418) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L488)

```diff
-   .SliderHeader .SecondaryButton {
+   .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowPrize .TeamRaceArtButton {
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L495-L750` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L425-L426) · [Before (L495-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L495-L750)

```diff
- .SliderDiv {
-   margin: auto
- }
- 
- .SliderCapped .rangeslider {
-   background-image: linear-gradient(to right, transparent calc(16px + (100% - 32px)*var(--slider-selectable)), hsla(0, 0%, 51%, .5) calc(16px + (100% - 32px)*var(--slider-selectable)))
- }
- 
- .SettingNote {
-   color: #d2d2d2;
-   font-size: 1rem
- }
- 
- .CheckboxContainer .SettingNote {
-   margin-top: .4rem
- }
- ... (240 more removed lines; see GitHub link above)
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowPrize .TeamRaceRowPrizeText {
+   align-items: flex-start;
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L753-L889` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L429) · [Before (L753-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L753-L889)

```diff
-   gap: .75rem
- }
- 
- .DeveloperToolsCategory .SettingBox .SliderDiv {
-   width: 100%
- }
- 
- .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   flex-wrap: wrap;
-   gap: .75rem 1rem
- }
- 
- .DeveloperToolsCategory .DeveloperToolsCategoryScreenshotSettings .SettingLabel {
- ... (121 more removed lines; see GitHub link above)
+   gap: .15rem;
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L893-L9194` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L433-L434) · [Before (L893-L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L893-L9194)

```diff
- .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper input,
- .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper input {
-   border-bottom-right-radius: 0;
-   border-top-right-radius: 0
- }
- 
- .AccountSettings .AccountSettingsInGameProfile .EnterAccNameDivWrapper .ChooseRandomNameButton,
- .AccountSettings .SetAccountNameDiv .EnterAccNameDivWrapper .ChooseRandomNameButton {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 2rem;
-   justify-content: center
- }
- ... (8286 more removed lines; see GitHub link above)
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowPrize .TeamRaceRowPrizeName {
+   font-size: 1.25rem
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9197-L9199` → after: `L437-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L437-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L437-L442) · [Before (L9197-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9197-L9199)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large {
-   --tileFrame: inset 0 0.4rem 0 hsla(0, 0%, 96%, .1);
-   --boxEdgeColour: #ffce5b
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowPrize .TeamRaceRowPrizeBadge {
+   align-items: center;
+   color: #ffd572;
+   display: inline-flex;
+   font-size: 1.15rem;
+   gap: .3rem
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9202-L9203` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L445-L447) · [Before (L9202-L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9202-L9203)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large:not(.SeasonPassRewardTile-claimable, .SeasonPassRewardTile-needsHyper) {
-   --tileRing: 0 0 0 3px #ffb914, 0 0 0 5px #101010, 0 0 2rem 0.5rem rgba(255, 185, 20, .4)
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceRowPrize .TeamRaceRowPrizeWho {
+   color: #d2d2d2;
+   font-size: 1.1rem
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9206-L9211` → after: `L450-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L450-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L450-L454) · [Before (L9206-L9211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9206-L9211)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked {
-   --boxArt: linear-gradient(165deg, #3c4b68, #171d33);
-   --boxArtOrigin: padding-box;
-   --boxArtPosition: 0 0;
-   --boxArtSize: auto;
-   --boxArtRepeat: repeat
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingRows.TeamRaceOwnRows {
+   align-self: stretch;
+   max-height: none;
+   overflow: visible;
+   padding-top: 0
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9214-L9215` → after: `L457-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L457-L461) · [Before (L9214-L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9214-L9215)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-locked .SeasonPassRewardTileName {
-   color: #fff
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceOwnStanding {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .3rem
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9218-L9223` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L464-L465) · [Before (L9218-L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9218-L9223)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large.SeasonPassRewardTile-hyper {
-   --boxArt: linear-gradient(165deg, #6b62e1, #312998 55%, #171d33);
-   --boxArtOrigin: padding-box;
-   --boxArtPosition: 0 0;
-   --boxArtSize: auto;
-   --boxArtRepeat: repeat
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .TeamRaceOwnStanding .SeasonGiftingOwnRow {
+   align-self: stretch
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9226-L9228` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L468-L469) · [Before (L9226-L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9226-L9228)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
-   background: radial-gradient(circle closest-side, #b3820e, transparent);
-   font-size: 4rem
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingRow {
+   font-size: 1.3rem
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9231-L9232` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L472-L473) · [Before (L9231-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9231-L9232)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon>* {
-   filter: none
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingPlayer .ProfilePreviewLeft {
+   overflow: hidden
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9235-L9236` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L476-L477) · [Before (L9235-L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9235-L9236)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadRight {
-   display: none
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingPlayer .ProfilePreviewName {
+   font-size: 1.2rem
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9239-L9244` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L480-L481) · [Before (L9239-L9244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9239-L9244)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft {
-   left: calc(var(--seasonPassFinalFade)*-1);
-   -webkit-mask: linear-gradient(to right, transparent, #000 var(--seasonPassFinalFade));
-   mask: linear-gradient(to right, transparent, #000 var(--seasonPassFinalFade));
-   pointer-events: none;
-   width: calc(50% + var(--seasonPassFinalFade))
+ .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingLeaderboard .SeasonGiftingRowGems {
+   font-size: 1.15rem
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9247-L9249` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L484-L487) · [Before (L9247-L9249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9247-L9249)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft:not(.SeasonPassTrackRoadFilled) {
-   background: repeating-linear-gradient(90deg, #171d33 0 .5rem, transparent .5rem 1rem)
- }
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceTabs {
+     display: flex
+   }
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9251-L9254` → after: `L489-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L489-L491) · [Before (L9251-L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9251-L9254)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft .SeasonPassTrackRoadProgress {
-   --seasonPassRoadProgress: calc(var(--seasonPassRoadFill)*(100% - var(--seasonPassFinalFade) - var(--seasonPassRoadBadgeHalf)));
-   left: var(--seasonPassFinalFade)
- }
+   .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists {
+     grid-template-columns: minmax(0, 1fr)
+   }
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9256-L9257` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L493-L496) · [Before (L9256-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9256-L9257)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoad {
-   --seasonPassRoadBadgeHalf: 1.7rem
+   .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .SeasonGiftingCardTitle,
+   .PremiumCurrencyPurchase.TeamRace .SeasonGifting.TeamRaceLists .TeamRaceListSlot:not(.TeamRaceListShown) {
+     display: none
+   }
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9260-L9264` → after: `L499-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L499-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L499-L503) · [Before (L9260-L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9260-L9264)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode.SeasonPassTierNodeLarge {
-   --tier-node-size: 3.4rem;
-   --tier-node-font-size: 1.5rem;
-   --tier-node-ring: 0 0 0 3px #ffb914, 0 0 0 5px #101010;
-   box-shadow: var(--tier-node-ring)
+ @keyframes newPlayerDealRise {
+   0% {
+     opacity: 0;
+     translate: 0 .8rem
+   }
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9267-L9268` → after: `L506-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L506-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L506-L510) · [Before (L9267-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9267-L9268)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode.SeasonPassTierNodeLarge.SeasonPassTierNodeReached {
-   box-shadow: var(--tier-node-ring), inset 0 .2rem 0 #ffce5b, inset 0 -.25rem 0 #b3820e
+ @keyframes newPlayerDealDrop {
+   0% {
+     opacity: 0;
+     translate: 0 -.6rem
+   }
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9271-L9289` → after: `L513-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L513-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L513-L517) · [Before (L9271-L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9271-L9289)

```diff
- .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
-   align-self: stretch;
-   background-color: #ffb914;
-   border-bottom: 1px solid #101010;
-   box-shadow: inset 0 -.2rem 0 #b3820e;
-   box-sizing: border-box;
-   color: #171d33;
-   flex: none;
-   font-size: .75rem;
-   font-weight: 900;
-   letter-spacing: .08em;
-   order: -1;
-   overflow: hidden;
-   padding: .3rem 1.6rem;
-   pointer-events: none;
-   text-align: center;
- ... (3 more removed lines; see GitHub link above)
+ @keyframes newPlayerDealPop {
+   0% {
+     opacity: 0;
+     scale: .3
+   }
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9292-L9295` → after: `L520-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L520-L522) · [Before (L9292-L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9292-L9295)

```diff
- @media(max-height:500px) {
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot {
-     padding-left: 1.2rem;
-     padding-right: 1.2rem
+ @keyframes newPlayerDealSlide {
+   0% {
+     translate: 0 .8rem
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9298-L9299` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L526-L528) · [Before (L9298-L9299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9298-L9299)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
-     font-size: 2.5rem
+ @keyframes newPlayerDealGrow {
+   0% {
+     scale: .6
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9302-L9303` → after: `L532-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L532-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L532-L535) · [Before (L9302-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9302-L9303)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoad {
-     --seasonPassRoadBadgeHalf: 1.25rem
+ @keyframes newPlayerDealStamp {
+   0% {
+     opacity: 0;
+     scale: 2.2
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9306-L9308` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L538-L540) · [Before (L9306-L9308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9306-L9308)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTierNode.SeasonPassTierNodeLarge {
-     --tier-node-size: 2.5rem;
-     --tier-node-font-size: 1.1rem
+   60% {
+     opacity: 1;
+     scale: .9
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9311-L9315` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L543-L544) · [Before (L9311-L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9311-L9315)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
-     font-size: .6rem;
-     letter-spacing: .04em;
-     padding-left: 1.1rem;
-     padding-right: 1.1rem
+   to {
+     scale: 1
```

#### 98. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9319-L9333` → after: `L548-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L548-L551) · [Before (L9319-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9319-L9333)

```diff
- @media(orientation:portrait) {
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal {
-     bottom: 0;
-     height: calc(var(--seasonPassFinalRowHeight) + var(--seasonPassFinalFade));
-     padding-left: 0;
-     padding-top: var(--seasonPassFinalFade);
-     right: auto;
-     width: auto
-   }
- 
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before {
-     background: linear-gradient(to right, var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%);
-     inset: 0;
-     -webkit-mask: linear-gradient(transparent, #000 var(--seasonPassFinalFade));
-     mask: linear-gradient(transparent, #000 var(--seasonPassFinalFade))
+ @keyframes newPlayerDealRaysTurn {
+   0% {
+     opacity: 0;
+     rotate: -40deg
```

#### 99. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9336-L9342` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L554-L555) · [Before (L9336-L9342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9336-L9342)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft {
-     height: calc(50% + var(--seasonPassFinalFade));
-     left: 50%;
-     -webkit-mask: linear-gradient(transparent, #000 var(--seasonPassFinalFade));
-     mask: linear-gradient(transparent, #000 var(--seasonPassFinalFade));
-     top: calc(var(--seasonPassFinalFade)*-1);
-     width: .5rem
+   15% {
+     opacity: 1
```

#### 100. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9345-L9347` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L559) · [Before (L9345-L9347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9345-L9347)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft:not(.SeasonPassTrackRoadFilled) {
-     background: repeating-linear-gradient(#171d33 0 .5rem, transparent .5rem 1rem)
-   }
+ @keyframes newPlayerDealSparkle {
```

#### 101. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9349-L9351` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L561-L565) · [Before (L9349-L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9349-L9351)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackRoadLeft .SeasonPassTrackRoadProgress {
-     left: 0;
-     top: var(--seasonPassFinalFade)
+   0%,
+   55%,
+   to {
+     opacity: 0;
+     scale: .2
```

#### 102. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9354-L9355` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L568-L570) · [Before (L9354-L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9354-L9355)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot:before {
-     width: 100%
+   70% {
+     opacity: 1;
+     scale: 1
```

#### 103. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9358-L9359` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L574-L576) · [Before (L9358-L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9358-L9359)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot.SeasonPassTrackSlot-free {
-     padding: .5rem .75rem .9rem .25rem
+ @keyframes newPlayerDealSheen {
+   0% {
+     translate: -110% 0
```

#### 104. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9362-L9363` → after: `L579-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L579-L581) · [Before (L9362-L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9362-L9363)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackSlot.SeasonPassTrackSlot-hyper {
-     padding: .5rem .25rem .9rem .75rem
+   20%,
+   to {
+     translate: 110% 0
```

#### 105. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9366-L9368` → after: `L585-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L585-L588) · [Before (L9366-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9366-L9368)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large {
-     align-content: flex-start;
-     flex-wrap: wrap
+ @keyframes teamRaceBurstRing {
+   0% {
+     opacity: .9;
+     scale: .2
```

#### 106. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9371-L9372` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L591-L593) · [Before (L9371-L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9371-L9372)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardIcon {
-     font-size: 2.5rem
+   to {
+     opacity: 0;
+     scale: 1.6
```

#### 107. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9375-L9376` → after: `L597-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L597-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L597-L600) · [Before (L9375-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9375-L9376)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassRewardTile.SeasonPassRewardTile-large .SeasonPassRewardTileName {
-     flex: 1 1
+ @keyframes teamRaceBurstSpark {
+   0% {
+     opacity: 1;
+     translate: 0 0
```

#### 108. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9379-L9382` → after: `L603-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L603-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L603-L605) · [Before (L9379-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9379-L9382)

```diff
-   .SeasonPassTrack .SeasonPassTrackColumn.SeasonPassTrackColumnFinal .SeasonPassTrackFinalRibbon {
-     flex-basis: calc(100% + 1rem);
-     font-size: .65rem;
-     margin: -.5rem -.5rem 0
+   to {
+     opacity: 0;
+     translate: 0 -4.5rem
```

#### 109. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9386-L9387` → after: `L609-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L609-L613) · [Before (L9386-L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9386-L9387)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked {
-   --seasonPassHyperRail: #1f447c
+ .PremiumCurrencyPurchase.TeamRace .TeamRacePrizeShow {
+   grid-gap: .6rem;
+   display: grid;
+   gap: .6rem;
+   grid-template-columns: minmax(0, 2fr) minmax(0, 3fr)
```

#### 110. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9390-L9392` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L616-L619) · [Before (L9390-L9392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9390-L9392)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
-   background: repeating-linear-gradient(-45deg, rgba(23, 29, 51, .35) 0 1.1rem, transparent 1.1rem 2.2rem) 100% 0/3.1112698372rem 50% repeat-x, linear-gradient(var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%) repeat-x var(--seasonPassFreeRail)
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRacePrizeShow {
+     grid-template-columns: minmax(0, 1fr)
+   }
```

#### 111. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9395-L9396` → after: `L622-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L622-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L622-L636) · [Before (L9395-L9396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9395-L9396)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper {
-   background: radial-gradient(ellipse at center, #2973d6, transparent) no-repeat, var(--seasonPassHyperRail)
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero {
+   align-items: center;
+   background: radial-gradient(80% 60% at 50% 40%, color-mix(in srgb, #cd9cea 55%, transparent), transparent 75%), linear-gradient(180deg, color-mix(in srgb, #cd9cea 27.5%, #28335a), #171d33 100%);
+   border: 1px solid #cd9cea;
+   box-shadow: inset 0 .2rem 0 hsla(0, 0%, 96%, .1), inset 0 -.35rem 0 rgba(23, 29, 51, .6), .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-shadow: inset 0 .2rem 0 hsla(0, 0%, 96%, .1), inset 0 -.35rem 0 rgba(23, 29, 51, .6), .2rem .25rem 0 rgba(0, 0, 0, .32), 0 0 1rem color-mix(in srgb, #cd9cea 50%, transparent);
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   isolation: isolate;
+   justify-content: flex-end;
+   overflow: hidden;
+   padding: .6rem;
+   position: relative;
+   text-align: center
```

#### 112. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9399-L9400` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L639-L641) · [Before (L9399-L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9399-L9400)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper:before {
-   background: repeating-conic-gradient(rgba(130, 179, 245, .12) 0 7deg, transparent 7deg 18deg)
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroText>*,
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero>* {
+   position: relative
```

#### 113. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9403-L9405` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L644-L645) · [Before (L9403-L9405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9403-L9405)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper .SeasonPassTicketBody,
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackLabelHyper .SeasonPassTicketStub {
-   filter: saturate(.55) brightness(.8)
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroText {
+   display: contents
```

#### 114. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9408-L9422` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L648-L649) · [Before (L9408-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9408-L9422)

```diff
- .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTicketLock {
-   align-items: center;
-   background-color: #ffb914;
-   border: 1px solid #101010;
-   box-shadow: inset 0 -.25em 0 #b3820e;
-   color: #171d33;
-   display: flex;
-   font-size: 1em;
-   height: 2.3em;
-   justify-content: center;
-   position: absolute;
-   right: -.7em;
-   rotate: calc(var(--ticketTilt)*-1);
-   top: -.7em;
-   width: 2.3em
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceRays {
+   --raysColour: color-mix(in srgb, #cd9cea 45%, transparent)
```

#### 115. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9425-L9429` → after: `L652-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L652-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L652-L654) · [Before (L9425-L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9425-L9429)

```diff
- @media(orientation:portrait) {
- 
-   .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackColumn.SeasonPassTrackColumnFinal:before,
-   .SeasonPassTrack.SeasonPassTrackHyperLocked .SeasonPassTrackScroller {
-     background: repeating-linear-gradient(-45deg, rgba(23, 29, 51, .35) 0 1.1rem, transparent 1.1rem 2.2rem) 0 100%/50% 3.1112698372rem repeat-y, linear-gradient(to right, var(--seasonPassHyperRail) 50%, var(--seasonPassFreeRail) 50%)
+ @keyframes spinningRays {
+   to {
+     rotate: 1turn
```

#### 116. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9433-L9448` → after: `L658-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L658-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L658-L666) · [Before (L9433-L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9433-L9448)

```diff
- @media(orientation:landscape)and (min-width:701px) {
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelHyper {
-     background-origin: border-box;
-     background-position: 100%;
-     background-size: calc(100% + var(--menuBleed-left, 0px)) 100%;
-     border-left: var(--menuBleed-left, 0) solid transparent;
-     clip-path: inset(0);
-     margin-left: calc(var(--menuBleed-left, 0px)*-1);
-     overflow: visible
-   }
- 
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree {
-     background-color: var(--seasonPassFreeRail);
-     border-left: var(--menuBleed-left, 0) solid transparent;
-     margin-left: calc(var(--menuBleed-left, 0px)*-1)
-   }
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceRays {
+   aspect-ratio: 1;
+   background: var(--spinningRays) center/100% 100%;
+   left: 50%;
+   position: absolute;
+   top: 40%;
+   translate: -50% -50%;
+   width: 150%
+ }
```

#### 117. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9450-L9453` → after: `L668-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L668-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L668-L673) · [Before (L9450-L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9450-L9453)

```diff
-   .SeasonPassTrack .SeasonPassTrackLabel.SeasonPassTrackLabelFree,
-   .SeasonPassTrack .SeasonPassTrackScroller {
-     border-bottom: var(--menuBleed-bottom, 0) solid transparent;
-     margin-bottom: calc(var(--menuBleed-bottom, 0px)*-1)
+ @media(prefers-reduced-motion:no-preference) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceRays {
+     animation-duration: 40s;
+     animation-iteration-count: infinite;
+     animation-name: spinningRays;
+     animation-timing-function: linear
```

#### 118. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9456-L9459` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L677-L678) · [Before (L9456-L9459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9456-L9459)

```diff
-   .SeasonPassTrack .SeasonPassTrackScroller {
-     border-right: var(--menuBleed-right, 0) solid transparent;
-     margin-right: calc(var(--menuBleed-right, 0px)*-1)
-   }
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceRays {
+   pointer-events: none
```

#### 119. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9462-L9468` → after: `L681-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L681-L683) · [Before (L9462-L9468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9462-L9468)

```diff
- @media(orientation:landscape)and (max-width:700px) {
-   .SeasonPassTrack .SeasonPassTrackScroller {
-     border-left: var(--menuBleed-left, 0) solid transparent;
-     border-right: var(--menuBleed-right, 0) solid transparent;
-     margin-left: calc(var(--menuBleed-left, 0px)*-1);
-     margin-right: calc(var(--menuBleed-right, 0px)*-1)
-   }
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceRays[data-off-screen],
+ html[data-app-covered] .WholeAppWrapper .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceRays {
+   animation-play-state: paused
```

#### 120. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9471-L9475` → after: `L686-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L686-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L686-L691) · [Before (L9471-L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9471-L9475)

```diff
- .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
-   align-items: center;
-   display: flex;
-   flex: none;
-   padding-left: 1rem
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroArt {
+   animation: newPlayerDealPop .45s cubic-bezier(.3, 1.5, .5, 1) .2s backwards;
+   background: none;
+   filter: drop-shadow(0 .3rem .6rem rgba(23, 29, 51, .6));
+   height: 13rem;
+   width: 100%
```

#### 121. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9478-L9482` → after: `L694-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L694-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L694-L697) · [Before (L9478-L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9478-L9482)

```diff
- .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll .SeasonPassTrackUnlockAllLabel {
-   align-items: center;
-   display: flex;
-   gap: .4rem;
-   white-space: nowrap
+ @media(prefers-reduced-motion:reduce) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroArt {
+     animation: none
+   }
```

#### 122. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9485-L9488` → after: `L700-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L700-L702) · [Before (L9485-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9485-L9488)

```diff
- @media(orientation:portrait) {
-   .SeasonPassTrack .SeasonPassTrackRow .SeasonPassTrackUnlockAll {
-     justify-content: center;
-     padding: 1rem 0 0
+ @media(orientation:portrait)and (max-width:600px) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroArt {
+     height: 11rem
```

#### 123. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9492-L9493` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L706-L709) · [Before (L9492-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9492-L9493)

```diff
- .SeasonGifting .SeasonGiftingExplainer {
-   gap: .9rem
+ @media(orientation:landscape)and (max-height:500px) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroArt {
+     height: 8rem
+   }
```

#### 124. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9496` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L712) · [Before (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9496)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow {
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroLabel {
```

#### 125. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9498-L9499` → after: `L714-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L714-L716) · [Before (L9498-L9499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9498-L9499)

```diff
-   display: flex;
-   gap: .5rem
+   display: inline-flex;
+   font-size: 1.35rem;
+   gap: .4rem
```

#### 126. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9502-L9504` → after: `L719-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L719-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L719-L721) · [Before (L9502-L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9502-L9504)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerTitleRow .SeasonGiftingExplainerInfo {
-   flex-shrink: 0;
-   font-size: 1.2rem
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroName {
+   font-size: 1.8rem;
+   font-weight: 900
```

#### 127. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9507` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L724) · [Before (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9507)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerText {
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero .TeamRaceHeroScore {
```

#### 128. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9509-L9517` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L726) · [Before (L9509-L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9509-L9517)

```diff
-   font-size: .9rem;
-   line-height: 1.4;
-   margin: .4rem 0 0
- }
- 
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrizes {
-   display: flex;
-   flex-direction: column;
-   gap: .3rem
+   font-size: 1.3rem
```

#### 129. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9520-L9525` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L729-L731) · [Before (L9520-L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9520-L9525)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerDivider {
-   background-color: hsla(0, 0%, 96%, .1);
-   border: none;
-   height: 2px;
-   margin: .3rem 0;
-   width: 100%
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero.TeamRaceHeroReveal .TeamRaceHeroArt {
+   animation: newPlayerDealStamp .6s cubic-bezier(.2, .9, .3, 1) .35s backwards;
+   height: 16rem
```

#### 130. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9528-L9547` → after: `L734-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L734-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L734-L737) · [Before (L9528-L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9528-L9547)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize {
-   align-items: center;
-   background: none;
-   background-color: #3c4b68;
-   border: 2px solid transparent;
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
-   cursor: pointer;
-   display: flex;
-   font: inherit;
-   gap: .6rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   min-height: 2.75rem;
- ... (4 more removed lines; see GitHub link above)
+ @media(prefers-reduced-motion:reduce) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHero.TeamRaceHeroReveal .TeamRaceHeroArt {
+     animation: none
+   }
```

#### 131. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9550-L9552` → after: `L740-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L740-L745) · [Before (L9550-L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9550-L9552)

```diff
- @media(hover:hover) {
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize:hover {
-     background-color: #394980
+ @media(orientation:landscape)and (max-height:500px) {
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHero.TeamRaceHeroReveal {
+     align-items: center;
+     flex-direction: row;
+     gap: 1.2rem;
+     justify-content: center
```

#### 132. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9556-L9558` → after: `L748-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L748-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L748-L752) · [Before (L9556-L9558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9556-L9558)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize.pad-focused {
-   background-color: #394980
- }
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHero.TeamRaceHeroReveal .TeamRaceHeroArt {
+     flex: none;
+     height: 11rem;
+     width: 11rem
+   }
```

#### 133. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9560-L9562` → after: `L754-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L754-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L754-L759) · [Before (L9560-L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9560-L9562)

```diff
- @media(hover:none) {
-   .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize:active {
-     background-color: #394980
+   .PremiumCurrencyPurchase.TeamRace .TeamRaceHero.TeamRaceHeroReveal .TeamRaceHeroText {
+     align-items: center;
+     display: flex;
+     flex-direction: column;
+     gap: .3rem;
+     min-width: 0
```

#### 134. `bundles/preprod.bloxd.io/chunks/css/266.css` (Changed code · before: `L9566-L9567` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76badR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-4f0c754776aaf6861416537dc2c13c0c6a5b3b107a9fc5e168c8c90ed4a76bad) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/css/266.css#L763-L765) · [Before (L9566-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/css/266.css#L9566-L9567)

```diff
- .SeasonGifting .SeasonGiftingExplainer .SeasonGiftingExplainerPrize.SeasonGiftingExplainerPrizeUltra {
-   border-color: #f18383
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceHero.TeamRaceHeroReveal .TeamRaceHeroArt.TeamRaceHeroWorn {
+   animation: none;
+   filter: none
```
