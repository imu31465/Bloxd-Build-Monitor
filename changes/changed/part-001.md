# Changed — Bundle Modifications Report (Part 001 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `1 / 80` (**371** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [Part 002 →](part-002.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/css/143.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/143.css` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6)

#### 1. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L607-L609` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L100) · [Before (L607-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L607-L609)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
+ .StudioLayout {
```

#### 2. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L611-L613` → after: `L102-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L102-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L102-L116) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L611-L613)

```diff
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   background: #1d2540;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: row;
+   height: 100vh;
+   height: 100dvh;
+   isolation: isolate;
+   position: relative;
+   width: 100vw;
+   width: 100dvw;
+   z-index: 1
```

#### 3. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L616-L631` → after: `L119-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L119-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L119-L125) · [Before (L616-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L616-L631)

```diff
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
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
+ .StudioLayout .StudioLayoutRight {
+   background: #222c4d;
+   display: flex;
+   flex: 1 0;
+   flex-direction: column;
+   min-width: 0;
+   padding-left: var(--notchLeft)
```

#### 4. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L634-L643` → after: `L128-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L128-L134) · [Before (L634-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L634-L643)

```diff
- @media(pointer:coarse) {
- 
-   .BloxdForm.GamemodeForm .SectionBody .MapType:before,
-   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:before,
-   .BloxdForm.MapTypeForm .SectionBody .MapType:before,
-   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioLayout .StudioLayoutRight .StudioTop {
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   padding: 1rem;
+   width: 100%
```

#### 5. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L646-L649` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L137-L138) · [Before (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L646-L649)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav {
+   grid-gap: 2rem;
```

#### 6. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L651-L662` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L140-L143) · [Before (L651-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L651-L662)

```diff
-   background-image: linear-gradient(rgba(0, 0, 0, .5), rgba(0, 0, 0, .5)), var(--background-image);
-   background-position: 50%;
-   background-size: cover;
-   border: 3px solid transparent;
-   border-radius: 0;
-   cursor: pointer;
-   display: flex;
-   height: 3rem;
-   justify-content: center;
-   padding: 1rem;
-   position: relative;
-   transition: border-color .2s
+   display: grid;
+   font-size: 1.6rem;
+   gap: 2rem;
+   grid-template-columns: 1fr auto 1fr
```

#### 7. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L665-L673` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L146-L148) · [Before (L665-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L665-L673)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   .BloxdForm.GamemodeForm .SectionBody .MapType,
-   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
-   .BloxdForm.MapTypeForm .SectionBody .MapType,
-   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-     font-size: 1.25rem;
-     padding: .5rem
-   }
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
+   justify-self: start;
+   white-space: nowrap
```

#### 8. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L676-L680` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L151-L154) · [Before (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L676-L680)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType.Selected,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Selected,
- .BloxdForm.MapTypeForm .SectionBody .MapType.Selected,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Selected {
-   border-color: #ffb914
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs {
+   display: flex;
+   gap: 1rem;
+   min-width: 0
```

#### 9. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L683-L687` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L157-L158) · [Before (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L683-L687)

```diff
- .BloxdForm.GamemodeForm .SectionBody .MapType:disabled,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:disabled,
- .BloxdForm.MapTypeForm .SectionBody .MapType:disabled,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:disabled {
-   cursor: default
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .StudioNavTabs .SecondaryButton {
+   white-space: nowrap
```

#### 10. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L690-L691` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L161-L165) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L690-L691)

```diff
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-template-columns: repeat(auto-fill, minmax(14.4rem, 1fr))
+ .StudioLayout .StudioLayoutRight .StudioBottom {
+   display: flex;
+   flex: 1 0;
+   min-height: 0;
+   width: 100%
```

#### 11. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L694-L698` → after: `L168-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L168-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L168-L172) · [Before (L694-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L694-L698)

```diff
- .BloxdForm.GamemodeForm.BasicOptions .SectionBody,
- .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
-   grid-auto-columns: minmax(0, 1fr);
-   grid-auto-flow: column;
-   grid-template-columns: none
+ .StudioLayout .StudioLayoutRight .StudioBottom .StudioContent {
+   flex: 1 0;
+   overflow: auto;
+   padding: 2rem 2rem 0;
+   scrollbar-gutter: stable
```

#### 12. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L701-L702` → after: `L175-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L175-L183) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L701-L702)

```diff
- .BloxdForm.GamemodeForm.BasicOptions .SectionBody .WorldGamemode {
-   height: 6rem
+ .StudioLayout .StudioLayoutRight .StudioBottom .StudioCentredMessage {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.5rem;
+   gap: 1rem;
+   justify-content: center;
+   text-align: center;
+   width: 100%
```

#### 13. `bundles/bloxd.io/chunks/css/143.css` (Changed code · before: `L705-L716` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-c73301389124f21ea377908aa41bb6a6c44886845b179450cdf964854d9ac8b6) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/143.css#L186-L187) · [Before (L705-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/143.css#L705-L716)

```diff
- @media(orientation:portrait)and (max-width:600px) {
- 
-   .BloxdForm.GamemodeForm .SectionBody,
-   .BloxdForm.MapTypeForm .SectionBody,
-   .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
-     grid-auto-flow: row;
-     grid-template-columns: repeat(2, minmax(0, 1fr))
-   }
- 
-   .BloxdForm.GamemodeForm.BasicOptions .SectionBody .WorldGamemode {
-     height: 3rem
-   }
+ .StudioLayout:has(.StudioLayoutLeft) .StudioLayoutRight {
+   padding-left: 0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/144.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/144.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386)

#### 1. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/144.css#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/144.css#L1)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
+ .StudioPage {
```

#### 2. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L4-L9` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/144.css#L4-L11) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/144.css#L4-L9)

```diff
-   gap: .5rem;
-   min-height: 0
- }
- 
- .SchematicList {
-   box-sizing: border-box;
+   gap: 1.5rem;
+   margin: 0 auto;
+   max-width: 100rem;
+   padding-bottom: 4rem
+ }
+ 
+ .StudioPage .StudioPageHeader {
+   align-items: center;
```

#### 3. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L12-L17` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/144.css#L14-L29) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/144.css#L12-L17)

```diff
-   justify-content: flex-start;
-   row-gap: .5rem;
-   width: 100%
- }
- 
- .SchematicList .NoSchematicsText {
+   gap: 1rem;
+   justify-content: space-between
+ }
+ 
+ .StudioPage .StudioPageHeader .StudioPageTitle {
+   font-size: 2rem;
+   margin: 0
+ }
+ 
+ .StudioPage .StudioPageLoader {
+   display: flex;
+   justify-content: center;
+   padding: 4rem 0
+ }
+ 
+ .StudioPage .StudioPageMessage {
```

#### 4. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L19-L20` → after: `L31-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L31-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/144.css#L31-L57) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/144.css#L19-L20)

```diff
-   font-size: 1rem;
-   margin: 2rem
+   font-size: 1.2rem;
+   padding: 4rem 0;
+   text-align: center
+ }
+ 
+ .StudioGameList .StudioPageHeader .GoldButton .ButtonBody {
+   font-size: 1rem
+ }
+ 
+ .StudioGameList .StudioGameListStatusChip {
+   background-color: #394980;
+   color: #d2d2d2;
+   display: inline-block;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .15rem .6rem;
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L99-L145` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/144.css#L136-L137) · [Before (L99-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/144.css#L99-L145)

```diff
- .TexturePackList {
-   grid-gap: 10px;
-   display: grid;
-   gap: 10px;
-   grid-template-columns: repeat(3, 1fr)
- }
- 
- .TexturePackList .TexturePack {
-   --boxEdgeWidth: 2px;
-   aspect-ratio: 3/2;
-   box-sizing: border-box;
-   cursor: pointer;
-   overflow: hidden;
-   position: relative
- }
- 
- ... (31 more removed lines; see GitHub link above)
+ .Table {
+   border-collapse: collapse;
```

#### 6. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L349-L355` → after: `L240-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L240-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/144.css#L240-L284) · [Before (L349-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/144.css#L349-L355)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload {
+ .StudioTable {
+   background-color: #3c4b68;
+   border: 1px solid #101010;
+   box-sizing: border-box;
+   text-align: left
+ }
+ 
+ .StudioTable thead {
+   background-color: #394980
+ }
+ 
+ .StudioTable thead th {
+   color: #adadad;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .75rem 1rem;
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L357-L425` → after: `L286-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L286-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/144.css#L286-L300) · [Before (L357-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/144.css#L357-L425)

```diff
-   border: 3px solid #2e3a66;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   height: 10rem;
-   justify-content: center;
-   padding: 2rem 1rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
- ... (53 more removed lines; see GitHub link above)
+   display: flex;
+   gap: .75rem
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail {
+   aspect-ratio: 3/2;
+   flex-shrink: 0;
+   height: 3rem;
+   overflow: hidden;
+   position: relative
+ }
+ 
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
+   height: 100%;
+   object-fit: cover;
```

#### 8. `bundles/bloxd.io/chunks/css/144.css` (Changed code · before: `L429-L544` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7c22edc242bd19ac8c204360088eff6d6573997668360d96417f0de4e1a11386) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/144.css#L304-L306) · [Before (L429-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/144.css#L429-L544)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions .NewButton {
-   align-items: center;
-   display: flex;
-   flex-grow: 1;
-   font-size: 1.5rem;
-   justify-content: center
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions .NewButton .ButtonBody {
-   padding: .8rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow {
-   width: 100%
- }
- 
- ... (100 more removed lines; see GitHub link above)
+ .StudioTable .StudioTableGameCell .StudioTableGameName {
+   font-weight: 800
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/146.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/146.css` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf)

#### 1. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L1-L6` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L1-L2) · [Before (L1-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L1-L6)

```diff
- .Table {
-   border-collapse: collapse;
-   width: 100%
- }
- 
- .MatchStat {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+   display: flex;
```

#### 2. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L8-L58` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L4-L39) · [Before (L8-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L8-L58)

```diff
-   padding: .35rem .5rem
- }
- 
- .MatchStat,
- .MatchStat b {
-   align-items: center;
-   display: flex
- }
- 
- .MatchStat b {
-   gap: .3rem
- }
- 
- .MatchStat b.Gold {
-   color: #ffb914
- }
- ... (35 more removed lines; see GitHub link above)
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
+ ... (20 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L67-L68` → after: `L43-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L43-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L43-L63) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L67-L68)

```diff
-   font-size: 1.1rem;
-   max-height: 100%;
+   gap: 4rem;
+   height: 100%;
+   justify-content: center;
+   left: 0;
+   padding: 2rem 0;
+   position: absolute;
+   top: 0;
+   width: 100%;
+   z-index: 10
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
+   align-items: center;
+   animation-delay: .2s;
+   background-color: rgba(179, 130, 14, .2);
+   color: #ffb914;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L70-L75` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L65-L78) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L70-L75)

```diff
-   width: min(58rem, 100%)
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardHeader {
-   align-items: center;
-   background: #2e3a66;
+   width: 14rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti {
+   font-size: 6rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti .ConfettiParticle {
+   animation-delay: .2s
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons {
+   align-items: center;
+   animation-delay: .5s;
```

#### 5. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L78-L105` → after: `L81-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L81-L93) · [Before (L78-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L78-L105)

```diff
-   padding: .4rem .4rem .4rem .9rem
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardHeader h2 {
-   align-items: center;
-   display: flex;
-   font-size: 1.3rem;
-   gap: .5em;
-   margin: 0;
-   white-space: nowrap
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardHeader .MatchBoardMeta {
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1rem;
- ... (12 more removed lines; see GitHub link above)
+   justify-content: center
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
+   font-size: 3rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .PopupHeader {
+   margin-bottom: 1.5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody {
+   flex: 0 1 auto;
```

#### 6. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L112` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L102) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L112)

```diff
- .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar {
```

#### 7. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L117` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L107) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L117)

```diff
- .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-track {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-track {
```

#### 8. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L121` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L111) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L121)

```diff
- .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-thumb {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-thumb {
```

#### 9. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L126-L144` → after: `L116-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L116-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L116-L243) · [Before (L126-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L126-L144)

```diff
- .MatchBoardOverlay .MatchBoard .MatchBoardColumn+.MatchBoardColumn {
-   border-left: 1px solid #101010
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable {
-   border-collapse: collapse;
-   table-layout: fixed;
-   width: 100%
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable td,
- .MatchBoardOverlay .MatchBoard .MatchBoardTable th {
-   padding: .3em .6em;
-   text-align: right;
-   white-space: nowrap
- }
- ... (3 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove {
+   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent)
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreBelow {
+   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent)
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove.CreateCustomLobbyBodyMoreBelow {
+   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent);
+   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent)
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody .CreateCustomLobbyFields {
+ ... (112 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L146-L160` → after: `L245-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L245-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L245-L275) · [Before (L146-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L146-L160)

```diff
-   width: auto
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable td:not(:first-child),
- .MatchBoardOverlay .MatchBoard .MatchBoardTable th:not(:first-child) {
-   width: 2.6em
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable td:last-child,
- .MatchBoardOverlay .MatchBoard .MatchBoardTable th:last-child {
-   width: 3.6em
- }
- 
- .MatchBoardOverlay .MatchBoard .MatchBoardTable thead th {
-   background: #222c4d;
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
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
+   display: flex;
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L407-L472` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L278) · [Before (L407-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L407-L472)

```diff
-   gap: 1em;
-   grid-column: 1/-1;
-   min-height: 44px;
-   padding: .9em 1em;
-   transition: transform .1s
- }
- 
- @media(hover:hover) {
-   .ShopHyperOffer:hover {
-     transform: scale(1.01)
-   }
- }
- 
- .ShopHyperOffer.pad-focused {
-   transform: scale(1.01)
- }
- ... (50 more removed lines; see GitHub link above)
+   margin: 2rem
```

#### 12. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L551-L577` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L357-L367) · [Before (L551-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L551-L577)

```diff
- .MapVoteStrip .MapVoteCards[hidden] {
-   display: none
- }
- 
- .MapVoteStrip .MapAddPrice {
-   font-feature-settings: "tnum";
-   align-items: center;
-   display: inline-flex;
-   flex-shrink: 0;
-   font-variant-numeric: tabular-nums;
-   font-weight: 800;
-   gap: .25em
- }
- 
- .MapVoteStrip .MapAddPrice .PremiumCurrencyIcon {
-   height: 1.1em;
- ... (11 more removed lines; see GitHub link above)
+ .TexturePackList {
+   grid-gap: 10px;
+   display: grid;
+   gap: 10px;
+   grid-template-columns: repeat(3, 1fr)
+ }
+ 
+ .TexturePackList .TexturePack {
+   --boxEdgeWidth: 2px;
+   aspect-ratio: 3/2;
+   box-sizing: border-box;
```

#### 13. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L579-L582` → after: `L369-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L369-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L369-L411) · [Before (L579-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L579-L582)

```diff
-   display: flex;
-   flex-shrink: 0;
-   font: inherit;
-   font-size: .9em;
+   overflow: hidden;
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
+ ... (27 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L801-L803` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L416-L417) · [Before (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L801-L803)

```diff
-   pointer-events: none;
-   position: fixed;
-   right: 0;
+   position: absolute;
+   text-align: center;
```

#### 15. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L805-L829` → after: `L419-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L419-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L419-L432) · [Before (L805-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L805-L829)

```diff
-   z-index: 3
- }
- 
- .MapVoteOverlay.Touch {
-   z-index: 6
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MapVoteOverlay.Touch {
-     align-items: flex-start;
-     padding-inline: 4px;
-     z-index: 7
-   }
- }
- 
- @media(orientation:landscape)and (max-height:500px) {
- ... (9 more removed lines; see GitHub link above)
+   white-space: pre-line;
+   width: 100%
+ }
+ 
+ .TexturePackList .TexturePack .TexturePackAuthor {
+   bottom: .2rem;
+   font-size: 1rem;
+   opacity: .6;
+   position: absolute;
+   right: .5rem
+ }
+ 
+ .CustomTexturePackContainer {
+   border: 1px solid #ffb914;
```

#### 16. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L832-L854` → after: `L451-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L451-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L451-L478) · [Before (L832-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L832-L854)

```diff
-   font-size: max(1rem, 10px, var(--vote-width)/70);
-   pointer-events: auto;
-   width: var(--vote-width)
- }
- 
- .MapVoteStrip .MapVoteHeader {
-   align-items: center;
-   background: #394980;
-   display: flex;
-   gap: .7em;
-   padding: .3em .4em .3em .7em
- }
- 
- .MapVoteStrip .MapVoteHeader .MapVoteTitle {
-   font-weight: 800;
-   margin-right: auto;
- ... (7 more removed lines; see GitHub link above)
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   justify-content: center;
+   min-height: 8rem;
+   padding: 2rem 1rem
+ }
+ 
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L856-L865` → after: `L480-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L480-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L480-L619) · [Before (L856-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L856-L865)

```diff
-   flex: 1 1;
-   font-size: .85em;
-   min-width: 0;
-   overflow: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
- 
- .MapVoteStrip .MapVoteHeader .MapVoteHide {
-   align-items: center;
+   font-size: 1.2rem;
+   text-align: center
+ }
+ 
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
+ ... (124 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L880-L881` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L628) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L880-L881)

```diff
-   padding: .2em .5em;
-   position: relative;
+   padding: 0;
```

#### 19. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L888` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L635-L639) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L888)

```diff
-   .MapVoteStrip .MapVoteHeader .MapVoteHide:before {
+ 
+   .BloxdForm.GamemodeForm .SectionBody .MapType:before,
+   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode:before,
+   .BloxdForm.MapTypeForm .SectionBody .MapType:before,
+   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode:before {
```

#### 20. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L890` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L641) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L890)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: min(0px, (100% - 44px)/2) max(.5rem/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
```

#### 21. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L895-L1014` → after: `L646-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L646-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L646-L662) · [Before (L895-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L895-L1014)

```diff
- @media(hover:hover) {
-   .MapVoteStrip .MapVoteHeader .MapVoteHide:hover {
-     color: #fff
-   }
- }
- 
- .MapVoteStrip .MapVoteHeader .MapVoteHide.pad-focused {
-   color: #fff
- }
- 
- @media(hover:none) {
-   .MapVoteStrip .MapVoteHeader .MapVoteHide:active {
-     color: #fff
-   }
- }
- 
- ... (104 more removed lines; see GitHub link above)
+ .BloxdForm.GamemodeForm .SectionBody .MapType,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+ .BloxdForm.MapTypeForm .SectionBody .MapType,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+   align-items: center;
+   background-image: linear-gradient(rgba(0, 0, 0, .5), rgba(0, 0, 0, .5)), var(--background-image);
+   background-position: 50%;
+   background-size: cover;
+   border: 3px solid transparent;
+   border-radius: 0;
+   cursor: pointer;
+   display: flex;
+   height: 3rem;
+   justify-content: center;
+   padding: 1rem;
+   position: relative;
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L1018-L1190` → after: `L666-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L666-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L666-L686) · [Before (L1018-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L1018-L1190)

```diff
-   .MapVoteStrip.Touch {
-     --vote-width: 100cqw;
-     font-size: clamp(12px, var(--vote-width)/26, 16px)
-   }
- 
-   .MapVoteStrip.Touch .MapVoteCard {
-     display: grid;
-     grid-template-columns: minmax(0, 1fr) auto;
-     grid-template-rows: minmax(0, 1fr) auto auto
-   }
- 
-   .MapVoteStrip.Touch .MapVoteCard .MapVoteCardImage {
-     align-self: stretch;
-     grid-column: 1/-1
-   }
- 
- ... (157 more removed lines; see GitHub link above)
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
+ .BloxdForm.GamemodeForm .SectionBody .MapType.Selected,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode.Selected,
+ .BloxdForm.MapTypeForm .SectionBody .MapType.Selected,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode.Selected {
+   border-color: #ffb914
+ }
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/css/146.css` (Changed code · before: `L1194-L1656` → after: `L690-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcfR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b5e6108fe687ac80295c8862441bf38c3c6760786fc33eb5a970887ed0e97bcf) · [After (L690-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/146.css#L690-L717) · [Before (L1194-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/146.css#L1194-L1656)

```diff
- .MapVoteStrip .MapVoteCard.Mine .MapVoteCardBar i {
-   background: #ffb914
- }
- 
- .MapVoteStrip .MapVoteCard .MapVoteCardImage {
-   aspect-ratio: 2/1;
-   background: #171d33;
-   overflow: hidden;
-   position: relative
- }
- 
- .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer {
-   inset: 0;
-   position: absolute;
-   z-index: auto
- }
- ... (447 more removed lines; see GitHub link above)
+ .BloxdForm.MapTypeForm .SectionBody {
+   grid-template-columns: repeat(auto-fill, minmax(14.4rem, 1fr))
+ }
+ 
+ .BloxdForm.GamemodeForm.BasicOptions .SectionBody,
+ .BloxdForm.MapTypeForm.BasicOptions .SectionBody {
+   grid-auto-columns: minmax(0, 1fr);
+   grid-auto-flow: column;
+   grid-template-columns: none
+ }
+ 
+ .BloxdForm.GamemodeForm.BasicOptions .SectionBody .WorldGamemode {
+   height: 6rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/147.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/147.css` (81 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66)

#### 1. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L1-L10495` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L1) · [Before (L1-L10495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L1-L10495)

```diff
- .BottomScreenMessage {
-   font-size: 2rem;
-   font-weight: 600;
-   position: relative
- }
- 
- .BottomScreenMessage.Error {
-   color: #ff9d87
- }
- 
- .BottomScreenMessage.Success {
-   color: #87ff9d
- }
- 
- .BottomScreenMessage.Warning {
-   color: #ffff87
- ... (10479 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
```

#### 2. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10499-L10639` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L5) · [Before (L10499-L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10499-L10639)

```diff
-   justify-content: center;
-   overflow: visible;
-   text-overflow: unset;
-   white-space: normal
- }
- 
- .ReplayViewerMediaButton .KeyboardButtonRepresentation {
-   font-size: .5rem
- }
- 
- .ReplayViewerMediaButton svg {
-   font-size: 1.75rem
- }
- 
- .ReplayViewerMediaButton.Compact {
-   font-size: 1.5rem;
- ... (125 more removed lines; see GitHub link above)
+   min-height: 0
```

#### 3. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10642` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L8-L9) · [Before (L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10642)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
+ .SchematicList {
+   box-sizing: border-box;
```

#### 4. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10645` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L12-L14) · [Before (L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10645)

```diff
-   gap: 4px
+   justify-content: flex-start;
+   row-gap: .5rem;
+   width: 100%
```

#### 5. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10648-L10650` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L17) · [Before (L10648-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10648-L10650)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
-   background: rgba(40, 51, 90, .85);
-   border: 1px solid #3c4b68;
+ .SchematicList .NoSchematicsText {
```

#### 6. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10652-L10722` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L19-L20) · [Before (L10652-L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10652-L10722)

```diff
-   cursor: pointer;
-   font-size: 11px;
-   height: 26px;
-   padding: 0 8px
- }
- 
- @media(hover:hover) {
-   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
-     border-color: #ffce5b;
-     color: #f6f6f6
-   }
- }
- 
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
-   border-color: #ffce5b;
-   color: #f6f6f6
- ... (55 more removed lines; see GitHub link above)
+   font-size: 1rem;
+   margin: 2rem
```

#### 7. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10725-L10728` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L23) · [Before (L10725-L10728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10725-L10728)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
-   align-items: center;
-   color: #f6f6f6;
-   cursor: pointer;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup {
```

#### 8. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10730-L10731` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L25-L29) · [Before (L10730-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10730-L10731)

```diff
-   font-size: 13px;
-   gap: 8px
+   gap: .5rem;
+   max-height: 75vh;
+   max-width: 55rem;
+   min-width: 40rem;
+   text-align: left
```

#### 9. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10734-L10735` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L32) · [Before (L10734-L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10734-L10735)

```diff
- .CubicBezierEasingEditor {
-   align-items: center;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupBody {
```

#### 10. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10738` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L35-L36) · [Before (L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10738)

```diff
-   gap: 8px
+   gap: .5rem;
+   overflow-y: auto
```

#### 11. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10741-L10747` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L39-L43) · [Before (L10741-L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10741-L10747)

```diff
- .CubicBezierEasingEditor .CubicBezierEasingEditorCanvas {
-   border: 1px solid #3c4b68;
-   cursor: crosshair;
-   display: block;
-   touch-action: none;
-   -webkit-user-select: none;
-   user-select: none
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle {
+   color: #d2d2d2;
+   font-size: 1rem;
+   font-weight: 700;
+   margin: 1rem 0 0
```

#### 12. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10750-L10755` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L46-L47) · [Before (L10750-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10750-L10755)

```diff
- .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
-   color: #adadad;
-   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
-   font-size: 11px;
-   text-align: center;
-   word-break: break-all
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
+   display: none
```

#### 13. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10758-L10764` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L50-L56) · [Before (L10758-L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10758-L10764)

```diff
- .ReplayTimelineMoments {
-   --replay-moment-size: 14px;
-   --replay-moment-spacing: var(--replay-moment-size);
-   --replay-moment-bottom: 1px;
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
+   --boxEdgeColour: #2e3a66;
+   border-width: 2px;
+   box-sizing: border-box;
+   overflow-y: auto;
+   padding: .5rem;
+   width: 100%
```

#### 14. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10767` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L59) · [Before (L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10767)

```diff
- .ReplayTimelineMoment {
+ .SchematicImageContainer {
```

#### 15. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10773-L10775` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L62-L63) · [Before (L10773-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10773-L10775)

```diff
-   font-size: 8px;
-   font-weight: 700;
-   height: var(--replay-moment-size);
+   font-size: 2rem;
+   height: 100%;
```

#### 16. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10777-L10811` → after: `L65-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L65-L68) · [Before (L10777-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10777-L10811)

```diff
-   line-height: 1;
-   padding: 0;
-   pointer-events: auto;
-   position: absolute;
-   touch-action: none;
-   transform: translateX(-50%);
-   width: var(--replay-moment-size);
-   z-index: 3
- }
- 
- @media(pointer:coarse) {
-   .ReplayTimelineMoment:before {
-     bottom: calc(-1px - var(--replay-moment-bottom));
-     content: "";
-     height: var(--replay-detail-track-height);
-     left: 50%;
- ... (19 more removed lines; see GitHub link above)
+   left: 0;
+   top: 0;
+   width: 100%;
+   z-index: 1
```

#### 17. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10814-L10818` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L71-L72) · [Before (L10814-L10818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10814-L10818)

```diff
- @media(hover:hover) {
-   .ReplayTimelineMoment:hover {
-     outline: 2px solid #f6f6f6;
-     z-index: 6
-   }
+ .SchematicImageContainer .LogoLoaderOuter {
+   border-color: #a4a4a4 #f6f6f6 #f6f6f6
```

#### 18. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10821-L10823` → after: `L75-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L75-L83) · [Before (L10821-L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10821-L10823)

```diff
- .ReplayTimelineMoment:focus-visible {
-   outline: 2px solid #f6f6f6;
-   z-index: 6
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

#### 19. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10826-L10827` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L86-L91) · [Before (L10826-L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10826-L10827)

```diff
- .ReplayMomentTooltip {
-   text-align: left
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
```

#### 20. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10830-L10833` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L94-L96) · [Before (L10830-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10830-L10833)

```diff
- .ReplayMomentTooltip .ReplayMomentTooltipTime {
-   font-feature-settings: "tnum";
-   color: #adadad;
-   font-variant-numeric: tabular-nums
+ .SchematicImageContainer .SchematicImageError {
+   color: #d2d2d2;
+   opacity: .4
```

#### 21. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10836-L10837` → after: `L99-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L99-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L99-L103) · [Before (L10836-L10837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10836-L10837)

```diff
- .SegmentedToggle.ReplayMomentScope {
-   margin-right: auto
+ .TexturePackList {
+   grid-gap: 10px;
+   display: grid;
+   gap: 10px;
+   grid-template-columns: repeat(3, 1fr)
```

#### 22. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10840-L10842` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L106-L110) · [Before (L10840-L10842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10840-L10842)

```diff
- .SegmentedToggle.ReplayMomentScope .ReplayMomentScopeName {
-   display: inline-block;
-   max-width: 10rem;
+ .TexturePackList .TexturePack {
+   --boxEdgeWidth: 2px;
+   aspect-ratio: 3/2;
+   box-sizing: border-box;
+   cursor: pointer;
```

#### 23. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10844-L10846` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L112) · [Before (L10844-L10846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10844-L10846)

```diff
-   text-overflow: ellipsis;
-   vertical-align: bottom;
-   white-space: nowrap
+   position: relative
```

#### 24. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10849-L10853` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L115-L117) · [Before (L10849-L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10849-L10853)

```diff
- @media not all and (pointer:coarse) {
-   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
-     font-size: .75rem;
-     min-width: 0;
-     padding: .125rem .5rem
+ @media(hover:hover) {
+   .TexturePackList .TexturePack:hover {
+     --boxEdgeColour: rgba(255, 185, 20, .5)
```

#### 25. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10857-L10871` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L121-L122) · [Before (L10857-L10871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10857-L10871)

```diff
- @media(max-height:720px), (max-width:1100px) {
-   .ReplayTimelineMoments {
-     --replay-moment-size: 12px;
-     --replay-moment-bottom: 0px
-   }
- 
-   .ReplayTimelineMoment {
-     font-size: 7px
-   }
- 
-   @media not all and (pointer:coarse) {
-     .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
-       font-size: .65rem
-     }
-   }
+ .TexturePackList .TexturePack.pad-focused {
+   --boxEdgeColour: rgba(255, 185, 20, .5)
```

#### 26. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10874-L10876` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L125-L127) · [Before (L10874-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10874-L10876)

```diff
- @media(pointer:coarse) {
-   .ReplayTimelineMoments {
-     --replay-moment-spacing: 44px
+ @media(hover:none) {
+   .TexturePackList .TexturePack:active {
+     --boxEdgeColour: rgba(255, 185, 20, .5)
```

#### 27. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10880-L10896` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L131-L132) · [Before (L10880-L10896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10880-L10896)

```diff
- .ReplayFreecamTouchControls {
-   z-index: 1
- }
- 
- .ReplayFreecamTouchControls,
- .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap {
-   inset: 0;
-   pointer-events: none;
-   position: absolute
- }
- 
- .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
-   pointer-events: auto
- }
- 
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
- ... (1 more removed lines; see GitHub link above)
+ .TexturePackList .TexturePack.Selected {
+   --boxEdgeColour: #ffb914
```

#### 28. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10899-L10902` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L135-L136) · [Before (L10899-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10899-L10902)

```diff
- @supports(width:1cqw) {
-   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
-   }
+ .TexturePackList .TexturePack.Disabled {
+   filter: grayscale(1)
```

#### 29. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10905-L10910` → after: `L139-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L139-L143) · [Before (L10905-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10905-L10910)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-   bottom: 50vh;
-   display: flex;
-   flex-direction: column;
-   gap: calc(var(--touch-unit)*.75);
-   pointer-events: none;
+ .TexturePackList .TexturePack .TexturePackBg {
+   background-position: 50%;
+   background-size: cover;
+   height: 100%;
+   left: 0;
```

#### 30. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10912-L10913` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L145-L146) · [Before (L10912-L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10912-L10913)

```diff
-   right: calc(var(--touch-unit)*1.25);
-   transform: translateY(50%)
+   top: 0;
+   width: 100%
```

#### 31. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10916` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L149) · [Before (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10916)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+ .TexturePackList .TexturePack .TexturePackName {
```

#### 32. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10918-L10919` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L151) · [Before (L10918-L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10918-L10919)

```diff
-   background-color: rgba(29, 37, 64, .6);
-   border: none;
+   background-color: rgba(0, 0, 0, .4);
```

#### 33. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10921` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L153-L155) · [Before (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10921)

```diff
-   height: calc(var(--touch-unit)*3.5);
+   font-size: 1.4rem;
+   font-weight: 700;
+   height: 100%;
```

#### 34. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10923-L10970` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L157) · [Before (L10923-L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10923-L10970)

```diff
-   padding: 0;
-   pointer-events: auto;
-   position: relative;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000;
-   touch-action: none;
-   -webkit-user-select: none;
-   user-select: none;
-   width: calc(var(--touch-unit)*3.5)
- }
- 
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa,
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
- ... (32 more removed lines; see GitHub link above)
+   left: 0;
```

#### 35. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10972-L10973` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L159-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L159-L162) · [Before (L10972-L10973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10972-L10973)

```diff
-   touch-action: none;
-   z-index: 0
+   text-align: center;
+   top: 0;
+   white-space: pre-line;
+   width: 100%
```

#### 36. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10976-L10981` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L165-L168) · [Before (L10976-L10981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10976-L10981)

```diff
- .SpectatorBannerLayer {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   inset: 0;
-   pointer-events: none;
+ .TexturePackList .TexturePack .TexturePackAuthor {
+   bottom: .2rem;
+   font-size: 1rem;
+   opacity: .6;
```

#### 37. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10983` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L170) · [Before (L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10983)

```diff
-   z-index: 6
+   right: .5rem
```

#### 38. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10986-L10989` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L173-L179) · [Before (L10986-L10989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10986-L10989)

```diff
- .SpectatorRibbon {
-   background: linear-gradient(90deg, transparent, rgba(23, 29, 51, .6) 15%, rgba(23, 29, 51, .6) 85%, transparent);
-   margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
-   padding: .4rem 2.5rem
+ .CustomTexturePackContainer {
+   border: 1px solid #ffb914;
+   box-sizing: border-box;
+   flex-shrink: 0;
+   margin-top: 2rem;
+   overflow: hidden;
+   width: 100%
```

#### 39. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L10992-L10999` → after: `L182-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L182-L187) · [Before (L10992-L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L10992-L10999)

```diff
- .SpectatorRibbon .SpectatorRibbonTitle {
-   align-items: center;
-   color: #ffb914;
-   display: flex;
-   font-size: 1.9rem;
-   gap: .5rem;
-   letter-spacing: .08em;
-   text-transform: uppercase
+ .CustomTexturePackContainer .CustomTextureWarning {
+   background-color: #ffb914;
+   color: #000;
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
```

#### 40. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11002-L11010` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L190-L195) · [Before (L11002-L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11002-L11010)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .SpectatorRibbon {
-     margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + 15.25rem + 44px);
-     padding: .3rem 1.5rem
-   }
- 
-   .SpectatorRibbon .SpectatorRibbonTitle {
-     font-size: 1.4rem
-   }
+ .CustomTexturePackContainer .CustomTextureError {
+   background-color: #e94646;
+   color: #fff;
+   font-size: 1rem;
+   padding: .4rem .5rem;
+   text-shadow: 0 0 0 #000
```

#### 41. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11013` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L198) · [Before (L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11013)

```diff
- .SpectatorControlsBar {
+ .CustomTexturePackContainer .CustomTextureFolderUpload {
```

#### 42. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11016-L11018` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L201-L202) · [Before (L11016-L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11016-L11018)

```diff
-   flex-direction: row;
-   flex-wrap: wrap;
-   gap: max(12px, .75rem);
+   flex-direction: column;
+   gap: 1rem;
```

#### 43. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11020` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L204-L205) · [Before (L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11020)

```diff
-   pointer-events: auto
+   min-height: 8rem;
+   padding: 2rem 1rem
```

#### 44. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11023-L11032` → after: `L208-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L208-L212) · [Before (L11023-L11032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11023-L11032)

```diff
- .SpectatorControlsBar .SpectatorButton {
-   font-size: max(13px, .95rem)
- }
- 
- @media(pointer:coarse) {
-   .SpectatorControlsBar .SpectatorButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(max(12px, .75rem)/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon {
+   font-size: 3rem;
+   opacity: .4;
+   text-shadow: 0 0 0 #000;
+   transition: opacity .3s
```

#### 45. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11035-L11036` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L215-L217) · [Before (L11035-L11036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11035-L11036)

```diff
- .SpectatorControlsBar .SpectatorButton .ButtonBody {
-   overflow: hidden
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadIcon.Active {
+   color: #5899f1;
+   opacity: 1
```

#### 46. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11039-L11045` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L220-L223) · [Before (L11039-L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11039-L11045)

```diff
- .SpectatorControlsBar .SpectatorButtonInner {
-   align-items: center;
-   display: flex;
-   gap: .4rem;
-   justify-content: center;
-   min-height: max(34px, 2.2rem);
-   white-space: nowrap
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions {
+   color: #d2d2d2;
+   font-size: 1.2rem;
+   text-align: center
```

#### 47. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11048-L11050` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L226-L227) · [Before (L11048-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11048-L11050)

```diff
- .SpectatorControlsBar .SpectatorButtonKey {
-   font-size: .75rem;
-   margin-bottom: 0
+ .CustomTexturePackContainer .CustomTextureFolderUpload .CustomTextureFolderUploadInstructions.Active {
+   color: #fff
```

#### 48. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11053-L11054` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L230-L231) · [Before (L11053-L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11053-L11054)

```diff
- .SpectatorControlsBar .SpectatorIconButton .ButtonBody {
-   padding: 0
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadIcon {
+   opacity: 1
```

#### 49. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11057-L11059` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L234-L235) · [Before (L11057-L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11057-L11059)

```diff
- .SpectatorControlsBar .SpectatorIconButton .SpectatorButtonInner {
-   min-height: max(30px, 1.9rem);
-   width: max(30px, 1.9rem)
+ .CustomTexturePackContainer .CustomTextureFolderUpload.ActiveDrag .CustomTextureFolderUploadInstructions {
+   color: #fff
```

#### 50. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11062-L11063` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L238-L240) · [Before (L11062-L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11062-L11063)

```diff
- .SpectatorControlsBar .SpectatorPlayAgain {
-   font-size: max(15px, 1.15rem)
+ .CustomTexturePackContainer .CustomTextureFolderUpload.Disabled {
+   opacity: .5;
+   pointer-events: none
```

#### 51. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11066-L11067` → after: `L243-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L243-L247) · [Before (L11066-L11067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11066-L11067)

```diff
- .SpectatorControlsBar .SpectatorPlayAgain .SpectatorButtonInner {
-   min-height: max(40px, 2.6rem)
+ .PackPickButtons {
+   display: flex;
+   flex-wrap: wrap;
+   gap: .75rem;
+   justify-content: center
```

#### 52. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11169` → after: `L349-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L349-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L349-L360) · [Before (L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11169)

```diff
- .LobbyLeaderboardPage {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload {
+   align-items: center;
+   border: 3px solid #2e3a66;
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0;
+   box-sizing: border-box;
```

#### 53. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11173` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L363-L366) · [Before (L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11173)

```diff
-   min-height: 0
+   gap: 1rem;
+   height: 10rem;
+   justify-content: center;
+   padding: 2rem 1rem
```

#### 54. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11176-L11187` → after: `L369-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L369-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L369-L373) · [Before (L11176-L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11176-L11187)

```diff
- .LobbyLeaderboardPage .LobbyLeaderboard {
-   align-items: flex-start;
-   border-bottom: var(--menuBleed-bottom, 0) solid transparent;
-   border-left: var(--menuBleed-left, 0) solid transparent;
-   border-right: var(--menuBleed-right, 0) solid transparent;
-   flex: 1 1 auto;
-   margin-bottom: calc(var(--menuBleed-bottom, 0px)*-1);
-   margin-left: calc(var(--menuBleed-left, 0px)*-1);
-   margin-right: calc(var(--menuBleed-right, 0px)*-1);
-   min-height: 0;
-   overflow: auto;
-   scroll-padding-top: 3rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon {
+   font-size: 3rem;
+   opacity: .4;
+   text-shadow: 0 0 0 #000;
+   transition: color .2s, opacity .3s
```

#### 55. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11190-L11192` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L376-L378) · [Before (L11190-L11192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11190-L11192)

```diff
- .LobbyLeaderboardPage .LobbyLeaderboard table {
-   border-collapse: separate;
-   border-spacing: 0
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Active {
+   color: #5899f1;
+   opacity: 1
```

#### 56. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11195-L11198` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L381-L382) · [Before (L11195-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11195-L11198)

```diff
- .LobbyLeaderboardPage .LobbyLeaderboard thead th {
-   position: sticky;
-   top: 0;
-   z-index: 3
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Active.TooBig {
+   color: #f39898
```

#### 57. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11201-L11207` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L385-L387) · [Before (L11201-L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11201-L11207)

```diff
- .LobbyLeaderboard {
-   background-color: #2e3a66;
-   display: flex;
-   flex: none;
-   font-size: 1.25rem;
-   overflow-x: auto;
-   width: 100%
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Complete {
+   color: #1dd06d;
+   opacity: 1
```

#### 58. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11210-L11234` → after: `L390-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L390-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L390-L394) · [Before (L11210-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11210-L11234)

```diff
- .LobbyManage .LobbyLeaderboard {
-   --boxEdgeWidth: 2px;
-   --boxRimWidth: 0.25rem;
-   --boxStripDepth: calc(0.4rem - 2px);
-   --boxLift: 0.25rem;
-   --boxSink: min(0.25rem, var(--boxStripDepth));
-   --boxEdgeColour: #101010;
-   --boxRimColour: hsla(0, 0%, 96%, .12);
-   --boxStripColour: #1d2540;
-   --boxOffset: 0px;
-   --boxArt: none;
-   --boxArtOrigin: padding-box;
-   --boxArtPosition: 0 0;
-   --boxArtSize: auto;
-   --boxArtRepeat: repeat;
-   background-image: linear-gradient(var(--boxStripColour), var(--boxStripColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradient(var(--boxEdgeColour), var(--boxEdgeColour)), linear-gradien … [truncated]
- ... (9 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadInstructions {
+   font-size: 1.2rem;
+   opacity: .4;
+   text-shadow: 0 0 0 #000;
+   transition: opacity .2s, color .3s
```

#### 59. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11237-L11239` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L397-L398) · [Before (L11237-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11237-L11239)

```diff
- .LobbyLeaderboard::-webkit-scrollbar {
-   height: 1.5vmin;
-   max-height: 12px
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadInstructions.Active {
+   opacity: 1
```

#### 60. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11242-L11245` → after: `L401-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L401-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L401-L403) · [Before (L11242-L11245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11242-L11245)

```diff
- .LobbyLeaderboard table {
-   flex: none;
-   min-width: 100%;
-   width: max-content
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadInstructions.Complete {
+   color: #1dd06d;
+   opacity: 1
```

#### 61. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11248-L11255` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L406-L408) · [Before (L11248-L11255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11248-L11255)

```diff
- .LobbyLeaderboard table thead th {
-   background-color: #394980;
-   color: #ffce5b;
-   font-size: 1rem;
-   font-weight: 700;
-   letter-spacing: .06em;
-   padding: .55rem 1rem;
-   text-transform: uppercase
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload.ActiveDrag .SchematicUploadIcon,
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload.ActiveDrag .SchematicUploadInstructions {
+   opacity: 1
```

#### 62. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11258-L11260` → after: `L411-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L411-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L411-L414) · [Before (L11258-L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11258-L11260)

```diff
- .LobbyLeaderboard table thead th .LobbyLeaderboardHeaderText {
-   margin: 0 auto;
-   max-width: 12.5em
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUploadButton {
+   border-top-left-radius: 0;
+   border-top-right-radius: 0;
+   box-sizing: border-box
```

#### 63. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11263-L11265` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L417-L418) · [Before (L11263-L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11263-L11265)

```diff
- .LobbyLeaderboard table thead th .LobbyLeaderboardHeaderText.LobbyLeaderboardNameColumn {
-   margin: 0;
-   text-align: left
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUploadButton .ButtonBody {
+   padding: 1rem
```

#### 64. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11268-L11269` → after: `L421-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L421-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L421-L426) · [Before (L11268-L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11268-L11269)

```diff
- .LobbyLeaderboard table tbody tr {
-   position: relative
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions {
+   align-items: center;
+   display: flex;
+   gap: 1rem;
+   justify-content: space-between;
+   width: 100%
```

#### 65. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11272-L11275` → after: `L429-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L429-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L429-L434) · [Before (L11272-L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11272-L11275)

```diff
- @media(pointer:coarse) {
-   .LobbyLeaderboard table tbody tr {
-     height: 44px
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions .NewButton {
+   align-items: center;
+   display: flex;
+   flex-grow: 1;
+   font-size: 1.5rem;
+   justify-content: center
```

#### 66. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11278-L11279` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L437-L438) · [Before (L11278-L11279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11278-L11279)

```diff
- .LobbyLeaderboard table tbody tr:nth-of-type(2n) {
-   background-color: rgba(57, 73, 128, .4)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions .NewButton .ButtonBody {
+   padding: .8rem
```

#### 67. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11282-L11283` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L441-L442) · [Before (L11282-L11283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11282-L11283)

```diff
- .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow) {
-   cursor: pointer
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow {
+   width: 100%
```

#### 68. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11286-L11289` → after: `L445-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L445-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L445-L453) · [Before (L11286-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11286-L11289)

```diff
- @media(hover:hover) {
-   .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow):hover {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicName {
+   box-shadow: none;
+   box-sizing: border-box;
+   font-size: 1.5rem;
+   height: 3rem;
+   margin-top: .5rem;
+   padding: .5rem;
+   text-align: left;
+   width: 100%
```

#### 69. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11292-L11293` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L456-L457) · [Before (L11292-L11293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11292-L11293)

```diff
- .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow).pad-focused {
-   background-color: rgba(57, 73, 128, .6)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicName.Error {
+   border: 2px solid #e94646
```

#### 70. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11296-L11299` → after: `L460-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L460-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L460-L469) · [Before (L11296-L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11296-L11299)

```diff
- @media(hover:none) {
-   .LobbyLeaderboard table tbody tr:not(.LobbyLeaderboardOwnRow):active {
-     background-color: rgba(57, 73, 128, .6)
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicDescription {
+   box-shadow: none;
+   box-sizing: border-box;
+   font-size: 1.5rem;
+   height: 7rem;
+   margin-top: .5rem;
+   padding: .5rem;
+   resize: none;
+   text-align: left;
+   width: 100%
```

#### 71. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11302-L11310` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L472-L473) · [Before (L11302-L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11302-L11310)

```diff
- .LobbyLeaderboard table tbody tr.LobbyLeaderboardOwnRow td:first-child:before {
-   background-color: #ffb914;
-   bottom: 0;
-   content: "";
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: .3rem;
-   z-index: 2
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicDescription.Hidden {
+   display: none
```

#### 72. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11313-L11316` → after: `L476-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L476-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L476-L482) · [Before (L11313-L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11313-L11316)

```diff
- .LobbyLeaderboard table tbody tr td {
-   font-size: 1.4rem;
-   padding: .3rem 1rem;
-   position: relative
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicError {
+   color: #f39898;
+   font-size: 1rem;
+   font-weight: 700;
+   height: 1rem;
+   margin-top: .1rem;
+   text-shadow: none
```

#### 73. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11319` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L485) · [Before (L11319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11319)

```diff
- .LobbyLeaderboard table tbody tr td .PlayerPfpAndName {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer {
```

#### 74. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11322` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L488-L489) · [Before (L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11322)

```diff
-   gap: .5em
+   margin-left: 1px;
+   margin-top: 1.5rem
```

#### 75. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11325-L11326` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L492-L495) · [Before (L11325-L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11325-L11326)

```diff
- .LobbyLeaderboard table tbody tr td.LobbyLeaderboardNameColumn {
-   overflow: hidden
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer .SchematicPopupSubtitle {
+   font-size: 1.35rem;
+   margin-left: 1rem;
+   margin-top: 0
```

#### 76. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11329-L11331` → after: `L498-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L498-L504) · [Before (L11329-L11331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11329-L11331)

```diff
- .LobbyLeaderboard table tbody tr td.LobbyLeaderboardNameColumn .LobbyLeaderboardValueText {
-   margin: 0;
-   text-align: left
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer.WarningBorder {
+   border: 1px solid #ffb914;
+   border-top-left-radius: 0;
+   border-top-right-radius: 0;
+   margin-left: -5px;
+   margin-right: -5px;
+   padding: .5rem
```

#### 77. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11334-L11335` → after: `L507-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L507-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L507-L518) · [Before (L11334-L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11334-L11335)

```diff
- .LobbyLeaderboard table tbody tr td+td {
-   border-left: .1rem solid hsla(0, 0%, 96%, .1)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicLobbyCodeWarning {
+   background-color: #ffb914;
+   border: 1px solid #ffb914;
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0;
+   color: #000;
+   font-size: .75rem;
+   font-weight: 700;
+   margin-left: -5px;
+   margin-right: -5px;
+   padding: .5rem 0 .5rem .5rem;
+   text-shadow: none
```

#### 78. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11338-L11339` → after: `L521-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L521-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L521-L527) · [Before (L11338-L11339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11338-L11339)

```diff
- .LobbyLeaderboard table tbody tr td.LobbyLeaderboardValueHighlighted .LobbyLeaderboardValueText {
-   color: #ffce5b
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons {
+   align-items: center;
+   display: flex;
+   gap: 1rem;
+   justify-content: space-between;
+   margin-top: 3rem;
+   width: 100%
```

#### 79. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11342-L11347` → after: `L530-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L530-L535) · [Before (L11342-L11347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11342-L11347)

```diff
- .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueText {
-   margin: 0 auto;
-   max-width: 24em;
-   position: relative;
-   text-align: center;
-   z-index: 2
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons .NewButton {
+   align-items: center;
+   display: flex;
+   flex-grow: 1;
+   font-size: 1.5rem;
+   justify-content: center
```

#### 80. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11350-L11356` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L538-L539) · [Before (L11350-L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11350-L11356)

```diff
- .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueBg {
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 1
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons .NewButton .ButtonBody {
+   padding: .8rem
```

#### 81. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L11359-L11361` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/147.css#L542-L543) · [Before (L11359-L11361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/147.css#L11359-L11361)

```diff
- .Table {
-   border-collapse: collapse;
-   width: 100%
+ .GameUpdatePrompt .PopupHeader {
+   text-wrap: balance
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/149.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/149.css` (217 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870)

#### 1. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1-L6` → after: `L1-L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L1-L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L1-L4) · [Before (L1-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1-L6)

```diff
- .SchematicPage {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   position: relative;
-   width: 100%
+ .BottomScreenMessage {
+   font-size: 2rem;
+   font-weight: 600;
+   position: relative
```

#### 2. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L9-L10` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L7-L8) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L9-L10)

```diff
- .SchematicPage>* {
-   flex-shrink: 0
+ .BottomScreenMessage.Error {
+   color: #ff9d87
```

#### 3. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L13-L16` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11-L12) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L13-L16)

```diff
- .SchematicPage.SchematicPagePopupVariant {
-   height: 70rem;
-   overflow-x: hidden;
-   overflow-y: auto
+ .BottomScreenMessage.Success {
+   color: #87ff9d
```

#### 4. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L19-L26` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L15-L16) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L19-L26)

```diff
- .SchematicPage .SchematicPageBody {
-   align-items: flex-start;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   padding-bottom: 1rem;
-   width: 100%
+ .BottomScreenMessage.Warning {
+   color: #ffff87
```

#### 5. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L29-L30` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L19-L24) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L29-L30)

```diff
- .SchematicPage .SchematicPageBody>* {
-   flex-shrink: 0
+ .BottomScreenMessage {
+   margin-bottom: 10px;
+   text-align: center;
+   text-shadow: 1px 1px 0 #000;
+   visibility: visible;
+   z-index: 1
```

#### 6. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L33-L34` → after: `L27-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L27-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L27-L39) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L33-L34)

```diff
- .SchematicPage .BackButton {
-   font-size: 1.5rem
+ .ControlsTutorialDiv {
+   background-color: rgba(46, 58, 102, .5);
+   bottom: 5rem;
+   color: #fff;
+   display: flex;
+   flex-direction: row;
+   font-size: 3rem;
+   gap: 2rem;
+   left: 50%;
+   padding: 1rem;
+   position: absolute;
+   transform: translateX(-50%);
+   z-index: 7
```

#### 7. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L37-L38` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L42-L43) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L37-L38)

```diff
- .SchematicPage .PublishingPolicyLink {
-   align-self: flex-start
+ .ControlsTutorialDiv.Covered {
+   visibility: hidden
```

#### 8. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L41-L42` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L46-L48) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L41-L42)

```diff
- .SchematicPage .ButtonBody .fa-info-circle {
-   color: #d2d2d2
+ .ControlsTutorialDiv .KeyHeader {
+   margin-bottom: 1rem;
+   text-align: center
```

#### 9. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L45-L48` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L51-L52) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L45-L48)

```diff
- .SchematicPage .SchematicPageName {
-   font-size: 1.4rem;
-   font-weight: 700;
-   width: 22rem
+ .ControlsTutorialDiv .WasdKeysTopRow {
+   margin: auto
```

#### 10. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L51-L56` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L55-L58) · [Before (L51-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L51-L56)

```diff
- .SchematicPage .SchematicPageDescription,
- .SchematicPage .SchematicPageName {
-   box-shadow: none;
-   box-sizing: border-box;
-   padding: .25rem .75rem;
-   text-align: start
+ .ControlsTutorialDiv .WasdKeysBottomRow {
+   display: flex;
+   flex-direction: row;
+   gap: .5rem
```

#### 11. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L59-L68` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L61-L64) · [Before (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L59-L68)

```diff
- .SchematicPage .SchematicPageDescription {
-   color: #d2d2d2;
-   font-size: 1.2rem;
-   font-weight: 600;
-   height: 4rem;
-   max-height: 4rem;
-   max-width: 100%;
-   min-height: 4rem;
-   min-width: 100%;
-   width: 100%
+ .ControlsTutorialDiv .KeyControlDiv {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 12. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L71-L82` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L67-L68) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L71-L82)

```diff
- .SchematicPage .SchematicPageFooter {
-   align-items: center;
-   background-color: #2e3a66;
-   bottom: 0;
-   box-sizing: border-box;
-   display: flex;
-   font-size: 1.2rem;
-   gap: .75rem;
-   justify-content: flex-end;
-   padding: 1rem;
-   position: sticky;
-   width: 100%
+ .ControlsTutorialDiv .KeyControlDiv .ControllerButtonRepresentation {
+   --pad-glyph-size: 1em
```

#### 13. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L85-L91` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L71-L77) · [Before (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L85-L91)

```diff
- .SchematicPage .SchematicPageFooterStatus {
-   align-items: center;
-   color: #ffb914;
-   display: flex;
-   font-weight: 700;
-   gap: .4rem;
-   margin-right: auto
+ @media(min-height:800px) {
+   .BottomCentre:has(>.MiddleTextBottom .MiddleText)>.ControlsTutorialDiv {
+     align-self: center;
+     margin-bottom: 1rem;
+     position: static;
+     transform: none
+   }
```

#### 14. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L94-L102` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L80-L82) · [Before (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L94-L102)

```diff
- .SchematicPage .SchematicPageFooterNotice {
-   background-color: rgba(255, 185, 20, .15);
-   border: 1px solid #ffb914;
-   box-sizing: border-box;
-   color: #ffce5b;
-   font-size: .95rem;
-   font-weight: 600;
-   margin-right: auto;
-   padding: .6rem .9rem
+ .TouchHand {
+   filter: drop-shadow(.2rem .25rem 0 rgba(0, 0, 0, .32));
+   position: absolute
```

#### 15. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L105-L109` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L85-L87) · [Before (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L105-L109)

```diff
- .SchematicPage .SchematicPageFooterStatusDot {
-   background-color: #ffb914;
-   flex-shrink: 0;
-   height: .45rem;
-   width: .45rem
+ .TouchHand path {
+   fill: #fff;
+   stroke: #1d2540
```

#### 16. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L112` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L90-L92) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L112)

```diff
- .SchematicPage .GameCategoryPicker {
+ .TouchControlsCard {
+   background-color: rgba(40, 51, 90, .85);
+   color: #fff;
```

#### 17. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L114-L115` → after: `L94-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L94-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L94-L108) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L114-L115)

```diff
-   flex-direction: row;
-   gap: 1rem
+   flex-wrap: wrap;
+   font-size: 1.3rem;
+   font-weight: 700;
+   gap: 1rem;
+   justify-content: center;
+   left: 50%;
+   max-width: calc(100vw - 12rem);
+   padding: 1rem 1.2rem;
+   pointer-events: none;
+   position: fixed;
+   text-align: center;
+   top: 22%;
+   transform: translateX(-50%);
+   width: max-content;
+   z-index: 7
```

#### 18. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L118-L119` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L111-L112) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L118-L119)

```diff
- .SchematicPage .GameCategoryPicker .GameCategoryGroup .Dropdown-placeholder {
-   width: 10rem
+ .TouchControlsCard.Covered {
+   visibility: hidden
```

#### 19. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L122-L124` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L115-L120) · [Before (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L122-L124)

```diff
- .SchematicPage .SaveChangesButton {
-   display: inline-block;
-   flex-shrink: 0
+ .TouchControlsCard .TouchCardTile {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   width: 6.5rem
```

#### 20. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L127-L128` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L123-L127) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L127-L128)

```diff
- .SchematicPage .SaveChangesButton .SaveChangesButtonBodyHidden {
-   visibility: hidden
+ .TouchControlsCard .TouchCardPicture {
+   background-color: rgba(57, 73, 128, .4);
+   height: 5.5rem;
+   position: relative;
+   width: 5.5rem
```

#### 21. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L131` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L130-L132) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L131)

```diff
- .SchematicPage .SaveChangesButton .LogoLoader {
+ .TouchControlsCard .TouchCardPicture .TouchCardMark {
+   border: 3px solid #d2d2d2;
+   height: 2.4rem;
```

#### 22. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L135` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L136-L137) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L135)

```diff
-   transform: translate(-50%, -50%)
+   transform: translate(-50%, -50%);
+   width: 2.4rem
```

#### 23. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L138-L142` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L140-L143) · [Before (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L138-L142)

```diff
- .BloxdForm .SectionTitle {
-   color: #d2d2d2;
-   font-size: 1rem;
-   padding-bottom: .5rem;
-   text-align: left
+ .TouchControlsCard .TouchCardPicture .TouchHand {
+   left: 45%;
+   top: 45%;
+   width: 2.8rem
```

#### 24. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L145-L153` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L146-L149) · [Before (L145-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L145-L153)

```diff
- .BloxdForm .SectionBody {
-   --boxEdgeColour: #2e3a66;
-   align-items: center;
-   border-width: 2px;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   padding: .5rem;
-   position: relative
+ .TouchControlsCard .TouchCardPicture.Stick .TouchCardMark {
+   border-radius: 50%;
+   height: 4rem;
+   width: 4rem
```

#### 25. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L156-L159` → after: `L152-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L152-L156) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L156-L159)

```diff
- .BloxdForm .SectionBody.SectionBodyHasWarning {
-   --boxEdgeColour: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
+ .TouchControlsCard .TouchCardPicture.Swipe .TouchCardMark {
+   border-style: dashed;
+   border-width: 2px;
+   height: 0;
+   width: 4.4rem
```

#### 26. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L162-L176` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L159-L160) · [Before (L162-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L162-L176)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay {
-   align-items: center;
-   background-color: transparent;
-   bottom: 0;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   justify-content: center;
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   top: 0;
-   transition: background-color .2s;
-   z-index: 2
+ .TouchControlsCard .TouchCardPicture.Hold .TouchCardMark {
+   border-color: #ffd572
```

#### 27. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L179-L182` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L163-L164) · [Before (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L179-L182)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
+ .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark {
+   background-color: #1d2540
```

#### 28. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L185-L187` → after: `L167-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L167-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L167-L172) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L185-L187)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
+ .TouchControlsCard .TouchCardPicture.Jump .TouchCardMark:after {
+   content: "⇧";
+   font-size: 1.6rem;
+   inset: 0;
+   line-height: 2.1rem;
+   position: absolute
```

#### 29. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L190-L192` → after: `L175-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L175-L179) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L190-L192)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
+ .TouchControlsCoach {
+   inset: 0;
+   pointer-events: none;
+   position: fixed;
+   z-index: 7
```

#### 30. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L195-L197` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L182-L183) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L195-L197)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError .svg-inline--fa {
-   color: #f39898;
-   font-size: 3rem
+ .TouchControlsCoach.Covered {
+   visibility: hidden
```

#### 31. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L200-L207` → after: `L186-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L186-L190) · [Before (L200-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L200-L207)

```diff
- .BloxdForm .SectionBodyWarning {
-   background-color: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   color: #000;
-   font-size: 1rem;
-   padding: .5rem 0 .5rem .5rem;
-   text-shadow: none
+ .TouchControlsCoach .TouchCoachTarget {
+   height: 7rem;
+   position: absolute;
+   transform: translate(-50%, -50%);
+   width: 7rem
```

#### 32. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L210-L214` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L193-L197) · [Before (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L210-L214)

```diff
- .LabeledInput {
-   align-items: stretch;
-   display: flex;
-   min-height: 3rem;
-   transition: filter .2s
+ .TouchControlsCoach .TouchCoachRipple {
+   animation: TouchCoachRipple 1.4s ease-out infinite;
+   border: 4px solid #ffce5b;
+   inset: 0;
+   position: absolute
```

#### 33. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L217-L219` → after: `L200-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L200-L203) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L217-L219)

```diff
- .LabeledInput.DisabledLabelInput {
-   filter: brightness(.6);
-   pointer-events: none
+ .TouchControlsCoach .TouchHand {
+   left: 40%;
+   top: 40%;
+   width: 4.5rem
```

#### 34. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L222-L223` → after: `L206-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L206-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L206-L218) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L222-L223)

```diff
- .LabeledInput.DisabledLabelInput .rc-checkbox-disabled {
-   filter: none
+ .TouchControlsCoach .TouchCoachLabel {
+   background-color: rgba(40, 51, 90, .85);
+   color: #fff;
+   font-size: 1.6rem;
+   font-weight: 700;
+   left: 50%;
+   max-width: calc(100vw - 12rem);
+   padding: .6rem 1.2rem;
+   position: absolute;
+   text-align: center;
+   top: 18%;
+   transform: translateX(-50%);
+   width: max-content
```

#### 35. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L226-L228` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L221-L223) · [Before (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L226-L228)

```diff
- .LabeledInput .LabeledInputTooltip {
-   font-size: 1.2rem;
-   max-width: 25rem
+ .TouchControlsCoach .TouchCoachLabel .TouchCoachCount {
+   color: #ffd572;
+   margin-right: .7rem
```

#### 36. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L231-L241` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L226-L228) · [Before (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L231-L241)

```diff
- .LabeledInput .Label {
-   align-items: center;
-   border-bottom-right-radius: 0;
-   border-right: none;
-   border-top-right-radius: 0;
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1.2rem;
-   gap: .4rem;
-   justify-content: center;
-   padding: .2rem .5rem
+ .TouchControlsCoach.Step-move .TouchCoachTarget {
+   height: 4.5rem;
+   width: 4.5rem
```

#### 37. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L244-L246` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L231-L234) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L244-L246)

```diff
- .LabeledInput .Label.ClickableLabel {
-   cursor: pointer;
-   position: relative
+ .TouchControlsCoach.Step-move .TouchCoachTarget .TouchHand {
+   animation: TouchCoachPointLeft 1.2s ease-in-out infinite;
+   left: 0;
+   top: 0
```

#### 38. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L249-L254` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L237-L239) · [Before (L249-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L249-L254)

```diff
- @media(pointer:coarse) {
-   .LabeledInput .Label.ClickableLabel:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .TouchControlsCoach.Step-look .TouchCoachTarget {
+   left: 68%;
+   top: 45%
```

#### 39. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L257-L265` → after: `L242-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L242-L244) · [Before (L257-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L257-L265)

```diff
- .LabeledInput .TextInput,
- .LabeledInput input[type=number] {
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   font-size: 1.2rem;
-   padding: .5rem;
-   text-align: left
+ .TouchControlsCoach.Step-look .TouchCoachTarget .TouchCoachRipple {
+   left: -3.5rem;
+   width: 14rem
```

#### 40. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L268-L269` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L247-L248) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L268-L269)

```diff
- .LabeledInput input[type=number] {
-   width: 7rem
+ .TouchControlsCoach.Step-look .TouchCoachTarget .TouchHand {
+   animation: TouchCoachSwipe 1.8s ease-in-out infinite
```

#### 41. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L272-L282` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L251-L253) · [Before (L272-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L272-L282)

```diff
- .LabeledInput .BloxdDropdownControl {
-   align-items: center;
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   font-size: 1.2rem;
-   height: 100%;
-   padding: 0 2rem 0 .5rem;
-   text-align: left
+ .TouchControlsCoach.Step-break .TouchCoachTarget {
+   left: 58%;
+   top: 46%
```

#### 42. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L285-L287` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L256-L257) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L285-L287)

```diff
- .LabeledInput .Dropdown-option {
-   font-size: 1.2rem;
-   text-align: left
+ .TouchControlsCoach.Step-break .TouchCoachTarget .TouchHand {
+   animation: TouchCoachHold 1.6s ease-in-out infinite
```

#### 43. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L290-L297` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L260-L261) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L290-L297)

```diff
- .LabeledInput .OtherInput {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   cursor: pointer;
-   display: flex;
-   justify-content: center;
-   padding: 0 1rem
+ .TouchControlsCoach.Step-done .TouchCoachLabel .TouchCoachCount {
+   color: #1dd06d
```

#### 44. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L300-L304` → after: `L264-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L264-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L264-L268) · [Before (L300-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L300-L304)

```diff
- .SwitchContainer {
-   align-items: center;
-   cursor: pointer;
-   display: inline-flex
- }
+ @keyframes TouchCoachRipple {
+   0% {
+     opacity: 1;
+     transform: scale(.6)
+   }
```

#### 45. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L306-L308` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L270-L273) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L306-L308)

```diff
- .SwitchContainer.SwitchContainerDisabled {
-   cursor: default;
-   pointer-events: none
+   to {
+     opacity: 0;
+     transform: scale(1.3)
+   }
```

#### 46. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L311-L317` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L276) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L311-L317)

```diff
- .PluginsGrid {
-   grid-gap: .5rem;
-   align-items: stretch;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(2, 1fr)
- }
+ @keyframes TouchCoachPointLeft {
```

#### 47. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L319-L328` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L278-L281) · [Before (L319-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L319-L328)

```diff
- .PluginCard {
-   --boxBackground: rgba(46, 58, 102, .5);
-   align-items: center;
-   cursor: pointer;
-   display: flex;
-   gap: .75rem;
-   min-width: 0;
-   padding: .6rem .75rem;
-   transition: scale .15s, background-color .15s, border-color .15s
- }
+   0%,
+   to {
+     transform: rotate(-90deg) translateY(0)
+   }
```

#### 48. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L330-L332` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L283-L284) · [Before (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L330-L332)

```diff
- @media(hover:hover) {
-   .PluginCard:hover {
-     scale: 1.03
+   50% {
+     transform: rotate(-90deg) translateY(-.8rem)
```

#### 49. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L336-L337` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L288-L297) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L336-L337)

```diff
- .PluginCard.pad-focused {
-   scale: 1.03
+ @keyframes TouchCoachSwipe {
+ 
+   0%,
+   to {
+     transform: translateX(-4rem)
+   }
+ 
+   50% {
+     transform: translateX(4rem)
+   }
```

#### 50. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L340-L342` → after: `L300-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L300-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L300-L309) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L340-L342)

```diff
- @media(hover:none) {
-   .PluginCard:active {
-     scale: 1.03
+ @keyframes TouchCoachHold {
+ 
+   0%,
+   to {
+     transform: scale(1)
+   }
+ 
+   30%,
+   80% {
+     transform: scale(.85)
```

#### 51. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L346-L348` → after: `L313-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L313-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L313-L322) · [Before (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L346-L348)

```diff
- .PluginCard.PluginCardDisabledForm {
-   filter: brightness(.6);
-   pointer-events: none
+ .StarterGoalsCard {
+   background-color: rgba(40, 51, 90, .85);
+   color: #fff;
+   font-size: 1rem;
+   max-height: 100%;
+   max-width: calc(100vw - 2rem);
+   overflow: hidden;
+   padding: .5rem .7rem;
+   pointer-events: none;
+   width: 16rem
```

#### 52. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L351-L352` → after: `L325-L8894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L325-L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L325-L8894) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L351-L352)

```diff
- .PluginCard .PluginCardIcon {
-   align-items: center;
+ .StarterGoalsCard .StarterGoalsHeader {
+   color: #ffd572;
+   display: flex;
+   font-size: .9rem;
+   font-weight: 700;
+   justify-content: space-between;
+   text-transform: uppercase
+ }
+ 
+ .StarterGoalsCard .StarterGoalsStep {
+   align-items: center;
+   animation: StarterGoalsNew .8s ease-out 1;
+   display: flex;
+   font-weight: 700;
+   gap: .6rem;
+   margin-top: .35rem
+ ... (8554 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L355` → after: `L8897-L9711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L8897-L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L8897-L9711) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L355)

```diff
-   height: 4rem;
+   font-size: calc(1rem*var(--interact-scale));
+   height: calc(34px*var(--interact-scale));
+   justify-content: center;
+   width: calc(34px*var(--interact-scale))
+ }
+ 
+ .TouchKeysRound .TouchInteractHit .TouchInteractKey {
+   border-radius: 999px
+ }
+ 
+ .TouchKeysRound .TouchInteractHit .TouchInteractKey .TouchInteractIcon {
+   border-radius: 50%
+ }
+ 
+ .TouchInteractHit[data-pressing] {
+   transition: none
+ ... (799 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L357` → after: `L9713-L9714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L9713-L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L9713-L9714) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L357)

```diff
-   width: 4rem
+   padding-bottom: var(--pad-hint-bar-clearance, 0);
+   pointer-events: auto
```

#### 55. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L360-L361` → after: `L9717-L9721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R9717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L9717-L9721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L9717-L9721) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L360-L361)

```diff
- .PluginCard .PluginCardIcon img {
-   -ms-interpolation-mode: nearest-neighbor;
+ .EmoteWheelOverlay .EmoteWheel {
+   position: relative
+ }
+ 
+ .EmoteWheelOverlay .EmoteWheelSvg {
```

#### 56. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L363-L367` → after: `L9723-L9724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R9723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L9723-L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L9723-L9724) · [Before (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L363-L367)

```diff
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   object-fit: contain;
+   inset: 0;
+   position: absolute;
```

#### 57. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L371-L373` → after: `L9728-L10151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R9728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L9728-L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L9728-L10151) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L371-L373)

```diff
- .PluginCard .PluginCardBody {
-   display: flex;
-   flex: 1 1 auto;
+ .EmoteWheelOverlay .EmoteWheelWedge {
+   fill: rgba(46, 58, 102, .9);
+   stroke: #b3820e;
+   stroke-width: .6;
+   cursor: pointer;
+   transition: fill .1s ease
+ }
+ 
+ @media(prefers-reduced-motion:reduce) {
+   .EmoteWheelOverlay .EmoteWheelWedge {
+     transition: none
+   }
+ }
+ 
+ @media(hover:hover) {
+   .EmoteWheelOverlay .EmoteWheelWedge:hover {
+ ... (408 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L375-L377` → after: `L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10153) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L375-L377)

```diff
-   gap: .15rem;
-   min-width: 0;
-   text-align: left
+   flex-wrap: wrap
```

#### 59. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L380-L382` → after: `L10156-L10157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10156-L10157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10156-L10157) · [Before (L380-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L380-L382)

```diff
- .PluginCard .PluginCardTitle {
-   color: #f6f6f6;
-   font-size: 1.2rem;
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxBody.CameraModes .ReplayViewerModeButton {
+   font-size: 1rem;
```

#### 60. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L384-L386` → after: `L10159-L10160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10159-L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10159-L10160) · [Before (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L384-L386)

```diff
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+   min-width: auto;
+   padding: .5rem
```

#### 61. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L389-L391` → after: `L10163-L10164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10163-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10163-L10164) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L389-L391)

```diff
- .PluginCard .PluginCardDescription {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerControlBox .ReplayViewerControlBoxValue {
+   font-feature-settings: "tnum";
```

#### 62. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L393-L399` → after: `L10166-L10170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10166-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10166-L10170) · [Before (L393-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L393-L399)

```diff
-   display: -webkit-box;
-   font-size: .75rem;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
+   font-size: 1rem;
+   font-variant-numeric: tabular-nums;
+   font-weight: 700;
+   min-width: 2.5rem;
+   text-align: center
```

#### 63. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L402-L405` → after: `L10173-L10177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10173-L10177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10173-L10177) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L402-L405)

```diff
- .PluginCard .PluginCardToggleLabel {
-   color: #d2d2d2;
-   flex-shrink: 0;
-   font-size: 1rem;
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerTickLabel {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-size: .75rem;
+   font-variant-numeric: tabular-nums;
```

#### 64. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L409-L411` → after: `L10181-L10186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10181-L10186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10181-L10186) · [Before (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L409-L411)

```diff
- .PluginCard.PluginCardEnabled {
-   --boxBackground: rgba(255, 185, 20, .2);
-   --boxEdgeColour: #ffb914
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerEmptyState {
+   color: #adadad;
+   font-size: .75rem;
+   font-weight: 700;
+   padding: .25rem;
+   text-align: center
```

#### 65. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L414-L415` → after: `L10189-L10192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10189-L10192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10189-L10192) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L414-L415)

```diff
- .PluginCard.PluginCardEnabled .PluginCardToggleLabel {
-   color: #ffb914
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
```

#### 66. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L418-L426` → after: `L10195-L10200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10195-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10195-L10200) · [Before (L418-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L418-L426)

```diff
- .SchematicPage .ManageWarningBanner {
-   background-color: rgba(255, 185, 20, .15);
-   border: 1px solid #ffb914;
-   box-sizing: border-box;
-   color: #ffce5b;
-   font-size: .95rem;
-   font-weight: 600;
-   padding: .6rem .9rem;
-   width: 100%
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSectionLabel {
+   color: #adadad;
+   font-size: .75rem;
+   font-weight: 700;
+   letter-spacing: .06em;
+   text-transform: uppercase
```

#### 67. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L429-L436` → after: `L10203-L10206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10203-L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10203-L10206) · [Before (L429-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L429-L436)

```diff
- .SchematicPage .ManageSettingsGrid {
-   grid-gap: 1rem;
-   align-items: start;
-   box-sizing: border-box;
-   display: grid;
-   gap: 1rem;
-   grid-template-columns: repeat(2, 1fr);
-   width: 100%
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineOverviewSection {
+   display: flex;
+   flex-direction: column;
+   gap: .25rem
```

#### 68. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L439-L442` → after: `L10209-L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10209-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10209-L10210) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L439-L442)

```diff
- @media(max-width:60rem) {
-   .SchematicPage .ManageSettingsGrid {
-     grid-template-columns: 1fr
-   }
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineOverviewSection.Hidden {
+   display: none
```

#### 69. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L445-L446` → after: `L10213-L10217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10213-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10213-L10217) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L445-L446)

```diff
- .SchematicPage .ManageCard {
-   box-sizing: border-box;
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineOverviewSection .ReplayTimelineOverviewTrack {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   cursor: pointer;
+   height: 1.25rem;
```

#### 70. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L448` → after: `L10219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10219) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L448)

```diff
-   width: 100%
+   position: relative
```

#### 71. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L451-L452` → after: `L10222-L10229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10222-L10229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10222-L10229) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L451-L452)

```diff
- .SchematicPage .ManageCard:has(.GameCategoryPicker) {
-   overflow: visible
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineViewport {
+   background: rgba(255, 185, 20, .12);
+   border-left: 1px solid rgba(255, 206, 91, .5);
+   border-right: 1px solid rgba(255, 206, 91, .5);
+   bottom: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 0
```

#### 72. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L455-L456` → after: `L10232-L10239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10232-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10232-L10239) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L455-L456)

```diff
- .SchematicPage .ManageCard.ManageCardDisabled .ManageCardBody {
-   filter: brightness(.6)
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkRegion {
+   background: rgba(255, 185, 20, .12);
+   bottom: 0;
+   box-shadow: inset 0 2px 0 rgba(255, 185, 20, .8);
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   z-index: 1
```

#### 73. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L459-L464` → after: `L10242-L10244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10242-L10244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10242-L10244) · [Before (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L459-L464)

```diff
- .SchematicPage .ManageCardHead {
-   align-items: center;
-   border-bottom: 1px solid #1d2540;
-   display: flex;
-   gap: .65rem;
-   padding: .85rem 1rem .7rem
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkRegion.Overview {
+   bottom: 1px;
+   top: 1px
```

#### 74. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L467-L474` → after: `L10247-L10249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10247-L10249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10247-L10249) · [Before (L467-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L467-L474)

```diff
- .SchematicPage .ManageCardIcon {
-   align-items: center;
-   background-color: #3c4b68;
-   color: #ffb914;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.6rem;
-   justify-content: center
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkRegion.Detail {
+   bottom: .5rem;
+   top: .5rem
```

#### 75. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L477-L481` → after: `L10252-L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10252-L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10252-L10256) · [Before (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L477-L481)

```diff
- .SchematicPage .ManageCardTitle {
-   color: #f6f6f6;
-   font-size: 1.1rem;
-   font-weight: 800;
-   margin: 0
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker {
+   pointer-events: none;
+   position: absolute;
+   transform: translateX(-50%);
+   z-index: 2
```

#### 76. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L484-L485` → after: `L10259-L10296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10259-L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10259-L10296) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L484-L485)

```diff
- .SchematicPage .ManageCardBody {
-   background-color: #3c4b68;
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker.Overview {
+   bottom: 0;
+   top: 0;
+   width: 2px
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker.Detail {
+   bottom: .25rem;
+   top: .25rem;
+   width: 3px
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineMarkMarker.In {
+   background: #1dd06d;
+   box-shadow: 0 0 6px rgba(29, 208, 109, .55)
+ }
+ ... (22 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L488-L490` → after: `L10299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10299) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L488-L490)

```diff
-   gap: 1rem;
-   padding: 1rem;
-   position: relative
+   gap: .5rem
```

#### 78. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L493-L496` → after: `L10302-L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10302-L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10302-L10314) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L493-L496)

```diff
- .SchematicPage .ManageCardDisabledOverlay {
-   cursor: not-allowed;
-   inset: 0;
-   position: absolute
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailHeader {
+   align-items: baseline;
+   display: flex;
+   gap: .75rem;
+   justify-content: space-between
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailRange {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-size: .75rem;
+   font-variant-numeric: tabular-nums;
+   font-weight: 700
```

#### 79. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L499-L500` → after: `L10317-L10323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10317-L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10317-L10323) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L499-L500)

```diff
- .SchematicPage .ManageStackedField+.ManageStackedField {
-   padding-top: 0
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineZoomBadge {
+   background: rgba(255, 185, 20, .15);
+   color: #ffce5b;
+   font-size: .75rem;
+   font-weight: 700;
+   margin-left: .5rem;
+   padding: .125rem .4rem
```

#### 80. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L503-L507` → after: `L10326-L10333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10326-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10326-L10333) · [Before (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L503-L507)

```diff
- .SchematicPage .ManageStackedFieldCaption {
-   color: #adadad;
-   font-size: .78rem;
-   line-height: 1.3;
-   margin-top: .35rem
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailTrack {
+   --replay-detail-track-height: min(3rem, 5vh);
+   background: linear-gradient(180deg, rgba(57, 73, 128, .55), rgba(40, 51, 90, .95));
+   border: 1px solid #3c4b68;
+   cursor: pointer;
+   height: var(--replay-detail-track-height);
+   position: relative;
+   touch-action: none
```

#### 81. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L510-L511` → after: `L10336-L10342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10336-L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10336-L10342) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L510-L511)

```diff
- .SchematicPage .ManageStackedFieldLabel {
-   margin-bottom: .35rem
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineDetailTrack:before {
+   background: rgba(29, 37, 64, .7);
+   content: "";
+   height: .5rem;
+   inset: min(1.25rem, 2vh) 0 auto;
+   margin: 0 .5rem;
+   position: absolute
```

#### 82. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L514-L520` → after: `L10345-L10353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10345-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10345-L10353) · [Before (L514-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L514-L520)

```diff
- .SchematicPage .ManageCard .BloxdForm .SectionTitle,
- .SchematicPage .ManageStackedFieldLabel {
-   color: #adadad;
-   font-size: .78rem;
-   font-weight: 800;
-   letter-spacing: .03em;
-   text-transform: uppercase
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSecondMarker {
+   background: hsla(0, 0%, 64%, .4);
+   bottom: 0;
+   pointer-events: none;
+   position: absolute;
+   top: 0;
+   transform: translateX(-50%);
+   width: 1px;
+   z-index: 1
```

#### 83. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L523-L524` → after: `L10356-L10359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10356-L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10356-L10359) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L523-L524)

```diff
- .SchematicPage .ManageCard .BloxdForm .SectionTitle {
-   padding-bottom: .4rem
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSecondMarker.Overview {
+   background: hsla(0, 0%, 64%, .3);
+   bottom: 2px;
+   top: 2px
```

#### 84. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L527-L528` → after: `L10362-L10369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10362-L10369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10362-L10369) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L527-L528)

```diff
- .SchematicPage .ManageCard .BloxdForm .SectionBody {
-   background: none;
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineSecondMarker.Detail {
+   background: hsla(0, 0%, 82%, .22);
+   bottom: .5rem;
+   top: .5rem
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker {
+   background: #14924c;
```

#### 85. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L530-L531` → after: `L10371-L10378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10371-L10378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10371-L10378) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L530-L531)

```diff
-   box-shadow: none;
-   padding: 0
+   box-shadow: 0 0 6px rgba(255, 185, 20, .55);
+   cursor: grab;
+   padding: 0;
+   pointer-events: auto;
+   position: absolute;
+   touch-action: none;
+   transform: translateX(-50%);
+   z-index: 5
```

#### 86. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L534-L541` → after: `L10381-L10382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10381-L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10381-L10382) · [Before (L534-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L534-L541)

```diff
- .SchematicPage .ManageField {
-   grid-gap: .4rem 1rem;
-   align-items: center;
-   border-bottom: 1px solid rgba(57, 73, 128, .4);
-   display: grid;
-   gap: .4rem 1rem;
-   grid-template-columns: 1fr auto;
-   transition: filter .15s
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker:hover {
+   box-shadow: 0 0 10px rgba(255, 185, 20, .85)
```

#### 87. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L544-L545` → after: `L10385-L10388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10385-L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10385-L10388) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L544-L545)

```diff
- .SchematicPage .ManageField:last-child {
-   border-bottom: none
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Overview {
+   height: 10px;
+   top: 2px;
+   width: 10px
```

#### 88. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L548-L550` → after: `L10391-L10394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10391-L10394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10391-L10394) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L548-L550)

```diff
- .SchematicPage .ManageField.ManageFieldDisabled {
-   filter: brightness(.6);
-   pointer-events: none
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Detail {
+   height: 12px;
+   top: 8px;
+   width: 12px
```

#### 89. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L553-L554` → after: `L10397-L10400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10397-L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10397-L10400) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L553-L554)

```diff
- .SchematicPage .ManageFieldText {
-   min-width: 0
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Selected {
+   box-shadow: 0 0 12px #ffb914;
+   outline: 2px solid #f6f6f6;
+   outline-offset: 1px
```

#### 90. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L557-L560` → after: `L10403-L10406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10403-L10406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10403-L10406) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L557-L560)

```diff
- .SchematicPage .ManageFieldLabel {
-   color: #f6f6f6;
-   font-size: .95rem;
-   font-weight: 600
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineCameraKeyframeMarker.Dragging {
+   box-shadow: 0 0 12px #ffb914;
+   cursor: grabbing;
+   transform: translateX(-50%) scale(1.25)
```

#### 91. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L563-L567` → after: `L10409-L10417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10409-L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10409-L10417) · [Before (L563-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L563-L567)

```diff
- .SchematicPage .ManageFieldCaption {
-   color: #adadad;
-   font-size: .78rem;
-   line-height: 1.3;
-   margin-top: .15rem
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelinePlayhead {
+   appearance: none;
+   -webkit-appearance: none;
+   cursor: grab;
+   padding: 0;
+   pointer-events: auto;
+   position: absolute;
+   transform: translateX(-50%);
+   z-index: 4
```

#### 92. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L570-L574` → after: `L10420-L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10420-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10420-L10421) · [Before (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L570-L574)

```diff
- .SchematicPage .ManageFieldControl {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   justify-self: end
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelinePlayhead.Scrubbing {
+   cursor: grabbing
```

#### 93. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L577-L578` → after: `L10424-L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10424-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10424-L10430) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L577-L578)

```diff
- .SchematicPage .ManageDropdown.Dropdown-root {
-   min-width: 11rem
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelinePlayhead.Overview {
+   background: #f6f6f6;
+   border: none;
+   bottom: 1px;
+   box-shadow: 0 0 6px hsla(0, 0%, 96%, .5);
+   top: 1px;
+   width: 3px
```

#### 94. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L581-L584` → after: `L10433-L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10433-L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10433-L10439) · [Before (L581-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L581-L584)

```diff
- .SchematicPage .ManageNumberField {
-   align-items: center;
-   display: flex;
-   gap: .4rem
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelinePlayhead.Detail {
+   background: #ffb914;
+   border: 2px solid #f6f6f6;
+   bottom: .25rem;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   top: .25rem;
+   width: .75rem
```

#### 95. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L587-L598` → after: `L10442-L10443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10442-L10443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10442-L10443) · [Before (L587-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L587-L598)

```diff
- .SchematicPage .ManageNumberField input[type=number] {
-   font-feature-settings: "tnum";
-   background-color: #2e3a66;
-   border: 1px solid #3c4b68;
-   border-radius: 0;
-   box-sizing: border-box;
-   color: #f6f6f6;
-   font-size: 1rem;
-   font-variant-numeric: tabular-nums;
-   padding: .4rem .5rem;
-   text-align: right;
-   width: 6rem
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineWheelHint {
+   font-size: .75rem
```

#### 96. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L601-L603` → after: `L10446-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10446-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10446-L10452) · [Before (L601-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L601-L603)

```diff
- .SchematicPage .ManageNumberField input[type=number]:focus {
-   border-color: #ffb914;
-   outline: none
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineWheelHint .Select {
+   color: #e94646
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayTimeline .ReplayTimelineWheelHint {
+   color: #949494;
+   text-align: right
```

#### 97. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L606-L610` → after: `L10455-L10626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10455-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10455-L10626) · [Before (L606-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L606-L610)

```diff
- .SchematicPage .ManageFieldUnit {
-   color: #adadad;
-   font-size: .78rem;
-   white-space: nowrap
- }
+ @media(max-height:720px), (max-width:1100px) {
+   .ReplayViewerOverlay .ReplayViewerBar {
+     gap: .35rem;
+     max-height: 42vh;
+     padding: .4rem .75rem .35rem
+   }
+ 
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerBarBody {
+     flex: 1 1 auto;
+     overflow-x: auto;
+     overflow-y: auto
+   }
+ 
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls {
+     gap: .5rem
+   }
+ ... (156 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L612-L618` → after: `L10628-L10631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10628-L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10628-L10631) · [Before (L612-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L612-L618)

```diff
- .PolicyList {
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   list-style: none;
-   margin: 0;
-   padding-left: .5rem
+   .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerMediaButton.Compact {
+     font-size: 1.25rem;
+     padding: .25rem
+   }
```

#### 99. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L621-L622` → after: `L10634-L10635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10634-L10635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10634-L10635) · [Before (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L621-L622)

```diff
- .PolicyList .PolicyListItem {
-   align-items: flex-start;
+ .ReplayViewerActionButton .ButtonBody {
+   align-items: center;
```

#### 100. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L624-L627` → after: `L10637-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10637-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10637-L10643) · [Before (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L624-L627)

```diff
-   font-size: 1.1rem;
-   gap: .6rem;
-   line-height: 1.4;
-   text-align: left
+   flex-direction: row;
+   gap: .5rem;
+   justify-content: space-between;
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal;
+   width: 100%
```

#### 101. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L630-L633` → after: `L10646-L10647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10646-L10647) · [Before (L630-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L630-L633)

```diff
- .PolicyList .PolicyListItem .svg-inline--fa {
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   margin-top: .15rem
+ .ReplayViewerActionButton .KeyboardButtonRepresentation {
+   font-size: .65rem
```

#### 102. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L636-L637` → after: `L10650-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10650-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10650-L10653) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L636-L637)

```diff
- .PolicyList .PolicyListItem.Allowed .svg-inline--fa {
-   color: #1dd06d
+ .ReplayViewerActionButton span {
+   flex-grow: 1;
+   font-size: .85rem;
+   text-align: center
```

#### 103. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L640-L641` → after: `L10656-L10657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10656-L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10656-L10657) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L640-L641)

```diff
- .PolicyList .PolicyListItem.NotAllowed .svg-inline--fa {
-   color: #f39898
+ .ReplayViewerMediaButton {
+   padding: .5rem
```

#### 104. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L644` → after: `L10660-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10660-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10660-L10661) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L644)

```diff
- .PromptGenericPopup.PublishingPolicyPopup {
+ .ReplayViewerMediaButton .ButtonBody {
+   align-items: center;
```

#### 105. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L647-L653` → after: `L10664-L10668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10664-L10668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10664-L10668) · [Before (L647-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L647-L653)

```diff
-   max-height: calc(100vh - 5rem);
-   max-height: calc(100dvh - 5rem);
-   max-width: min(90vw, 40rem)
- }
- 
- .PromptGenericPopup.PublishingPolicyPopup>* {
-   flex-shrink: 0
+   gap: .5rem;
+   justify-content: center;
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal
```

#### 106. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L656-L661` → after: `L10671-L10672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10671-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10671-L10672) · [Before (L656-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L656-L661)

```diff
- .PromptGenericPopup.PublishingPolicyPopup .PublishingPolicyRows {
-   background-color: #3c4b68;
-   flex-shrink: 1;
-   min-height: 0;
-   overflow-y: auto;
-   padding: 1rem 1.2rem
+ .ReplayViewerMediaButton .KeyboardButtonRepresentation {
+   font-size: .5rem
```

#### 107. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L664-L666` → after: `L10675-L10676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10675-L10676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10675-L10676) · [Before (L664-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L664-L666)

```diff
- .PromptGenericPopup.PublishingPolicyPopup .PublishingPolicyRows.PublishingPolicyRowsMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 3rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 3rem), transparent)
+ .ReplayViewerMediaButton svg {
+   font-size: 1.75rem
```

#### 108. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L669-L670` → after: `L10679-L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10679-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10679-L10682) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L669-L670)

```diff
- .PromptGenericPopup.PublishingPolicyPopup .PublishingPolicyAgree {
-   margin: 1rem 0
+ .ReplayViewerMediaButton.Compact {
+   font-size: 1.5rem;
+   line-height: .75;
+   padding: .5rem .5rem .75rem
```

#### 109. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L673-L676` → after: `L10685-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10685-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10685-L10687) · [Before (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L673-L676)

```diff
- .PromptGenericPopup.PublishingPolicyPopup .PublishingPolicyAgree .Label {
-   flex: 1 1;
-   justify-content: flex-start;
-   text-align: left
+ .ReplayViewerMediaButton.Compact .ButtonBody {
+   gap: .75rem;
+   overflow-y: hidden
```

#### 110. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L679-L684` → after: `L10690-L10692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10690-L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10690-L10692) · [Before (L679-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L679-L684)

```diff
- .PublishButtonContainer {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   justify-content: flex-start
+ .ReplayViewerMediaButton.Compact .KeyboardButtonRepresentation {
+   font-size: .75rem;
+   line-height: 1.2
```

#### 111. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L687-L688` → after: `L10695-L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10695-L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10695-L10696) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L687-L688)

```diff
- .PublishButtonContainer .ButtonBody {
-   padding: .5rem 1rem
+ .ReplayViewerCompactButton {
+   font-size: .8rem
```

#### 112. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L691-L692` → after: `L10699-L10707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10699-L10707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10699-L10707) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L691-L692)

```diff
- .PublishButtonContainer .ButtonBody .fa-info-circle {
-   color: #d2d2d2
+ .ReplayViewerPopover {
+   --boxBackground: rgba(23, 29, 51, .97);
+   color: #f6f6f6;
+   padding: 12px;
+   pointer-events: auto;
+   position: fixed;
+   transform: translate(-50%, -100%);
+   visibility: hidden;
+   z-index: 15
```

#### 113. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L695-L696` → after: `L10710-L10711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10710-L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10710-L10711) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L695-L696)

```diff
- .PublishButtonContainer .SecondaryButton {
-   font-size: 1rem
+ .ReplayViewerPopover.Positioned {
+   visibility: visible
```

#### 114. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L699-L700` → after: `L10714-L10715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10714-L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10714-L10715) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L699-L700)

```diff
- .PublishButtonContainer .LogoLoader {
-   font-size: 1.8rem
+ .ReplayViewerPopover.Below {
+   transform: translate(-50%)
```

#### 115. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L703-L711` → after: `L10718-L10719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10718-L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10718-L10719) · [Before (L703-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L703-L711)

```diff
- .PublishButtonContainer .PublishSuspendedNotice {
-   background-color: rgba(255, 185, 20, .15);
-   border: 1px solid #ffb914;
-   box-sizing: border-box;
-   color: #ffce5b;
-   flex-basis: 100%;
-   font-size: .95rem;
-   font-weight: 600;
-   padding: .6rem .9rem
+ .ReplayViewerPopover.ReplayKeyframePopover {
+   width: min(360px, 100vw - 24px)
```

#### 116. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L714-L721` → after: `L10722-L10727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10722-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10722-L10727) · [Before (L714-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L714-L721)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailPolicyError,
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadError {
-   background-color: #e94646;
-   border: 1px solid #e94646;
-   color: #fff;
-   font-size: 1rem;
-   padding: .1rem .6rem .4rem;
-   text-shadow: 0 0 0 #000
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverHeader {
+   align-items: baseline;
+   display: flex;
+   gap: 12px;
+   justify-content: space-between;
+   margin-bottom: 10px
```

#### 117. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L724-L725` → after: `L10730-L10733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10730-L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10730-L10733) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L724-L725)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup {
-   width: 56rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
```

#### 118. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L728-L729` → after: `L10736-L10738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10736-L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10736-L10738) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L728-L729)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .PopupHeader {
-   margin-bottom: .85rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTick {
+   color: #adadad;
+   font-size: 12px
```

#### 119. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L732-L733` → after: `L10741-L10745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10741-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10741-L10745) · [Before (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L732-L733)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner {
-   position: relative
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 {
+   display: flex;
+   flex-direction: column;
+   gap: 6px;
+   margin-bottom: 10px
```

#### 120. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L736-L737` → after: `L10748-L10753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10748-L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10748-L10753) · [Before (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L736-L737)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner.ThumbnailUploaderSuccess {
-   overflow: hidden
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Label {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 121. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L740-L742` → after: `L10756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10756) · [Before (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L740-L742)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay {
-   align-items: center;
-   background-color: #2e3a66;
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs {
```

#### 122. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L745-L752` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10759) · [Before (L745-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L745-L752)

```diff
-   gap: 2rem;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 10
+   gap: 6px
```

#### 123. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L755` → after: `L10762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10762) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L755)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis {
```

#### 124. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L757-L759` → after: `L10764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10764) · [Before (L757-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L757-L759)

```diff
-   animation-delay: .2s;
-   background-color: rgba(179, 130, 14, .2);
-   color: #ffb914;
+   color: #949494;
```

#### 125. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L761-L765` → after: `L10766-L10768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10766-L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10766-L10768) · [Before (L761-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L761-L765)

```diff
-   font-size: 8rem;
-   height: 10rem;
-   justify-content: center;
-   position: relative;
-   width: 10rem
+   flex-direction: row;
+   font-size: 11px;
+   gap: 8px
```

#### 126. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L768-L769` → after: `L10771-L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10771-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10771-L10774) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L768-L769)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti {
-   font-size: 4rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis>span {
+   color: #adadad;
+   flex: 0 0 14px;
+   font-weight: 700
```

#### 127. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L772-L773` → after: `L10777-L10785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10777-L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10777-L10785) · [Before (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L772-L773)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessIcon .Confetti .ConfettiParticle {
-   animation-delay: .2s
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #f6f6f6;
+   flex: 1 1;
+   font-size: 13px;
+   height: 30px;
+   min-width: 0;
+   padding: 0 8px
```

#### 128. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L776-L779` → after: `L10788-L10790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10788-L10790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10788-L10790) · [Before (L776-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L776-L779)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay .ThumbnailUploadSuccessText {
-   animation-delay: .3s;
-   font-size: 1.8rem;
-   font-weight: 800
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input:focus {
+   border-color: #ffce5b;
+   outline: none
```

#### 129. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L782-L786` → after: `L10793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10793) · [Before (L782-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L782-L786)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox {
-   align-items: flex-start;
-   align-self: center;
-   border: 2px solid transparent;
-   cursor: pointer;
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing {
```

#### 130. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L788-L793` → after: `L10795-L10797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10795-L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10795-L10797) · [Before (L788-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L788-L793)

```diff
-   font-size: 1.2rem;
-   gap: .5rem;
-   padding: .5rem;
-   text-align: start;
-   -webkit-user-select: none;
-   user-select: none
+   flex-direction: column;
+   gap: 8px;
+   margin-bottom: 10px
```

#### 131. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L796` → after: `L10800-L10802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10800-L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10800-L10802) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L796)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox.Policy {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingLabel {
+   color: #adadad;
+   font-size: 11px;
```

#### 132. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L798-L810` → after: `L10804-L10805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10804-L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10804-L10805) · [Before (L798-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L798-L810)

```diff
-   margin-bottom: .5rem;
-   margin-top: 1.5rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadCheckbox.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e94646
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailPolicyError {
-   border-radius: 0 0 0 0;
-   margin-top: -.75rem
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 133. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L813-L815` → after: `L10808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10808) · [Before (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L813-L815)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .CannotUploadThumbnailItem {
-   align-items: center;
-   color: #f39898;
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
```

#### 134. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L817-L820` → after: `L10810-L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10810-L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10810-L10811) · [Before (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L817-L820)

```diff
-   font-size: 1.3rem;
-   gap: 1rem;
-   padding: 1rem 2rem;
-   text-align: start
+   flex-wrap: wrap;
+   gap: 4px
```

#### 135. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L823-L825` → after: `L10814-L10821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10814-L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10814-L10821) · [Before (L823-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L823-L825)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .CannotUploadThumbnailItem .svg-inline--fa {
-   flex-shrink: 0;
-   font-size: 2rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #d2d2d2;
+   cursor: pointer;
+   font-size: 11px;
+   height: 26px;
+   padding: 0 8px
```

#### 136. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L828-L830` → after: `L10824-L10828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10824-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10824-L10828) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L828-L830)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody {
-   display: flex;
-   gap: 1.5rem
+ @media(hover:hover) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
+     border-color: #ffce5b;
+     color: #f6f6f6
+   }
```

#### 137. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L833-L837` → after: `L10831-L10833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10831-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10831-L10833) · [Before (L833-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L833-L837)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploaderLeft {
-   box-sizing: border-box;
-   flex: 1 1;
-   min-width: 0;
-   padding: 1rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
+   border-color: #ffce5b;
+   color: #f6f6f6
```

#### 138. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L840-L843` → after: `L10836-L10840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10836-L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10836-L10840) · [Before (L840-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L840-L843)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploaderLeft .SchematicPopupSubtitle {
-   font-size: 1.3rem;
-   font-weight: 800;
-   margin: 0 0 .75rem
+ @media(hover:none) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:active {
+     border-color: #ffce5b;
+     color: #f6f6f6
+   }
```

#### 139. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L846-L851` → after: `L10843-L10846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10843-L10846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10843-L10846) · [Before (L846-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L846-L851)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploadPolicy {
-   background-color: rgba(57, 73, 128, .35);
-   box-sizing: border-box;
-   flex: 0 0 auto;
-   padding: 1rem 1.2rem;
-   width: 24rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.Active {
+   background: rgba(255, 185, 20, .15);
+   border-color: #ffb914;
+   color: #ffce5b
```

#### 140. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L854-L857` → after: `L10849-L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10849-L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10849-L10853) · [Before (L854-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L854-L857)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderBody .ThumbnailUploadPolicy .ThumbnailUploadPolicyTitle {
-   font-size: 1.3rem;
-   font-weight: 800;
-   margin: 0 0 .75rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverActions {
+   display: flex;
+   flex-wrap: wrap;
+   gap: 6px;
+   justify-content: flex-end
```

#### 141. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L860-L864` → after: `L10856-L10857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10856-L10857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10856-L10857) · [Before (L860-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L860-L864)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: .5rem
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover {
+   padding: 8px
```

#### 142. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L867` → after: `L10860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10860) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L867)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone {
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions {
```

#### 143. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L872-L889` → after: `L10863-L10864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10863-L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10863-L10864) · [Before (L872-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L872-L889)

```diff
-   flex-direction: column;
-   gap: 1rem;
-   height: 16rem;
-   justify-content: center;
-   padding: 2rem 1rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e94646
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
- ... (2 more removed lines; see GitHub link above)
+   flex-wrap: wrap;
+   gap: 6px
```

#### 144. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L892-L895` → after: `L10867-L10868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10867-L10868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10867-L10868) · [Before (L892-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L892-L895)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadPreview {
-   max-height: 8rem;
-   max-width: 100%;
-   object-fit: contain
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions .ReplayViewerActionButton.Quiet {
+   opacity: .75
```

#### 145. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L898-L903` → after: `L10871-L10872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10871-L10872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10871-L10872) · [Before (L898-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L898-L903)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions {
-   font-size: 1.2rem;
-   opacity: .4;
-   padding: .1rem;
-   text-shadow: 0 0 0 #000;
-   transition: opacity .2s, color .3s
+ .ReplayViewerPopover.ReplayUiVisibilityPopover {
+   width: min(360px, 100vw - 24px)
```

#### 146. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L906-L907` → after: `L10875-L10876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10875-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10875-L10876) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L906-L907)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions.Active {
-   opacity: 1
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverHeader {
+   margin-bottom: 10px
```

#### 147. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L910-L912` → after: `L10879-L10882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10879-L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10879-L10882) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L910-L912)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone .ThumbnailUploadInstructions.Preview {
-   font-size: 1rem;
-   opacity: .5
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
```

#### 148. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L915-L917` → after: `L10885-L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10885-L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10885-L10888) · [Before (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L915-L917)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ActiveDrag .ThumbnailUploadIcon,
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadDropzone.ActiveDrag .ThumbnailUploadInstructions {
-   opacity: 1
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks {
+   display: flex;
+   flex-direction: column;
+   gap: 8px
```

#### 149. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L920` → after: `L10891-L10894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10891-L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10891-L10894) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L920)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews {
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
+   align-items: center;
+   color: #f6f6f6;
+   cursor: pointer;
```

#### 150. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L922-L923` → after: `L10896-L10897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10896-L10897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10896-L10897) · [Before (L922-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L922-L923)

```diff
-   gap: 1rem;
-   justify-content: center
+   font-size: 13px;
+   gap: 8px
```

#### 151. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L926` → after: `L10900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10900) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L926)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview {
+ .CubicBezierEasingEditor {
```

#### 152. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L930-L946` → after: `L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10904) · [Before (L930-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L930-L946)

```diff
-   gap: .35rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectLabel {
-   font-size: 1rem;
-   font-weight: 800;
-   opacity: .5
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame {
-   border: 0 solid transparent;
-   height: 8rem;
-   overflow: hidden
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame.Square {
- ... (1 more removed lines; see GitHub link above)
+   gap: 8px
```

#### 153. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L949-L953` → after: `L10907-L10909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10907-L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10907-L10909) · [Before (L949-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L949-L953)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame.Wide {
-   aspect-ratio: 16/9
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailAspectPreviews .ThumbnailAspectPreview .ThumbnailAspectFrame img {
+ .CubicBezierEasingEditor .CubicBezierEasingEditorCanvas {
+   border: 1px solid #3c4b68;
+   cursor: crosshair;
```

#### 154. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L955-L957` → after: `L10911-L10913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10911-L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10911-L10913) · [Before (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L955-L957)

```diff
-   height: 100%;
-   object-fit: cover;
-   width: 100%
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none
```

#### 155. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L960-L966` → after: `L10916-L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10916-L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10916-L10919) · [Before (L960-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L960-L966)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput {
-   border: 2px solid transparent;
-   box-sizing: border-box;
-   font-size: 1.5rem;
-   font-weight: 700;
-   margin-top: 1rem;
-   padding: .25rem .75rem;
+ .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
+   color: #adadad;
+   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
+   font-size: 11px;
```

#### 156. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L968` → after: `L10921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10921) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L968)

```diff
-   width: 100%
+   word-break: break-all
```

#### 157. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L971-L974` → after: `L10924-L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10924-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10924-L10930) · [Before (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L971-L974)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e94646
+ .ReplayTimelineMoments {
+   --replay-moment-size: 14px;
+   --replay-moment-spacing: var(--replay-moment-size);
+   --replay-moment-bottom: 1px;
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 158. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L977-L980` → after: `L10933-L10950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10933-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10933-L10950) · [Before (L977-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L977-L980)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadWarning {
-   color: #ffb914;
-   font-size: 1.15rem;
-   padding: .4rem .6rem
+ .ReplayTimelineMoment {
+   align-items: center;
+   border: 1px solid #1d2540;
+   bottom: var(--replay-moment-bottom);
+   cursor: pointer;
+   display: flex;
+   font-size: 8px;
+   font-weight: 700;
+   height: var(--replay-moment-size);
+   justify-content: center;
+   line-height: 1;
+   padding: 0;
+   pointer-events: auto;
+   position: absolute;
+   touch-action: none;
+   transform: translateX(-50%);
+ ... (2 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L983-L985` → after: `L10953-L10962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10953-L10962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10953-L10962) · [Before (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L983-L985)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ValidationError+.ThumbnailUploadError {
-   border-radius: 0 0 0 0;
-   margin-top: -.5rem
+ @media(pointer:coarse) {
+   .ReplayTimelineMoment:before {
+     bottom: calc(-1px - var(--replay-moment-bottom));
+     content: "";
+     height: var(--replay-detail-track-height);
+     left: 50%;
+     position: absolute;
+     transform: translateX(-50%);
+     width: 44px
+   }
```

#### 160. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L988-L990` → after: `L10965-L10967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10965-L10967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10965-L10967) · [Before (L988-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L988-L990)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadButton {
-   box-sizing: border-box;
-   margin-top: auto
+ .ReplayTimelineMoment[data-tone=good] {
+   background: #1dd06d;
+   color: #1d2540
```

#### 161. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L993-L994` → after: `L10970-L10972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10970-L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10970-L10972) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L993-L994)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadButton .ButtonBody {
-   padding: 1rem
+ .ReplayTimelineMoment[data-tone=bad] {
+   background: #e94646;
+   color: #fff
```

#### 162. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L997-L998` → after: `L10975-L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10975-L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10975-L10977) · [Before (L997-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L997-L998)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailActionMsg {
-   margin-left: .5rem
+ .ReplayTimelineMoment[data-tone=neutral] {
+   background: #d2d2d2;
+   color: #1d2540
```

#### 163. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1001-L1002` → after: `L10980-L10984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10980-L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10980-L10984) · [Before (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1001-L1002)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailActionMsg--success {
-   color: #1dd06d
+ @media(hover:hover) {
+   .ReplayTimelineMoment:hover {
+     outline: 2px solid #f6f6f6;
+     z-index: 6
+   }
```

#### 164. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1005-L1006` → after: `L10987-L10989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10987-L10989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10987-L10989) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1005-L1006)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailActionMsg--error {
-   color: #f39898
+ .ReplayTimelineMoment:focus-visible {
+   outline: 2px solid #f6f6f6;
+   z-index: 6
```

#### 165. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1009-L1010` → after: `L10992-L10993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10992-L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10992-L10993) · [Before (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1009-L1010)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailActionMsg--info {
-   color: #ffce5b
+ .ReplayMomentTooltip {
+   text-align: left
```

#### 166. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1013-L1019` → after: `L10996-L10999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L10996-L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L10996-L10999) · [Before (L1013-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1013-L1019)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice {
-   align-items: flex-start;
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   margin-bottom: .75rem;
-   text-align: start
+ .ReplayMomentTooltip .ReplayMomentTooltipTime {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-variant-numeric: tabular-nums
```

#### 167. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1022-L1023` → after: `L11002-L11003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11002-L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11002-L11003) · [Before (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1022-L1023)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .ThumbnailRejectionNoticeTitle {
-   font-weight: 800
+ .SegmentedToggle.ReplayMomentScope {
+   margin-right: auto
```

#### 168. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1026-L1029` → after: `L11006-L11012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11006-L11012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11006-L11012) · [Before (L1026-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1026-L1029)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail {
-   align-items: flex-start;
-   display: flex;
-   gap: .75rem
+ .SegmentedToggle.ReplayMomentScope .ReplayMomentScopeName {
+   display: inline-block;
+   max-width: 10rem;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   vertical-align: bottom;
+   white-space: nowrap
```

#### 169. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1032-L1041` → after: `L11015-L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11015-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11015-L11020) · [Before (L1032-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1032-L1041)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage {
-   align-items: center;
-   background-color: #394980;
-   color: #adadad;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.5rem;
-   height: 4.5rem;
-   justify-content: center;
-   width: 8rem
+ @media not all and (pointer:coarse) {
+   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+     font-size: .75rem;
+     min-width: 0;
+     padding: .125rem .5rem
+   }
```

#### 170. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1044-L1047` → after: `L11023-L11026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11023-L11026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11023-L11026) · [Before (L1044-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1044-L1047)

```diff
- @media(max-width:30rem) {
-   .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage {
-     height: 2.8rem;
-     width: 5rem
+ @media(max-height:720px), (max-width:1100px) {
+   .ReplayTimelineMoments {
+     --replay-moment-size: 12px;
+     --replay-moment-bottom: 0px
```

#### 171. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1051-L1054` → after: `L11029-L11037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11029-L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11029-L11037) · [Before (L1051-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1051-L1054)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailImage img {
-   height: 100%;
-   object-fit: cover;
-   width: 100%
+   .ReplayTimelineMoment {
+     font-size: 7px
+   }
+ 
+   @media not all and (pointer:coarse) {
+     .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+       font-size: .65rem
+     }
+   }
```

#### 172. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1057-L1062` → after: `L11040-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11040-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11040-L11043) · [Before (L1057-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1057-L1062)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails {
-   display: flex;
-   flex-direction: column;
-   gap: .15rem;
-   min-width: 0;
-   overflow-wrap: anywhere
+ @media(pointer:coarse) {
+   .ReplayTimelineMoments {
+     --replay-moment-spacing: 44px
+   }
```

#### 173. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1065-L1069` → after: `L11046-L11047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11046-L11047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11046-L11047) · [Before (L1065-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1065-L1069)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailName {
-   font-weight: 800;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
+ .ReplayFreecamTouchControls {
+   z-index: 1
```

#### 174. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1072-L1075` → after: `L11050-L11054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11050-L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11050-L11054) · [Before (L1072-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1072-L1075)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows {
-   list-style: none;
-   margin: 0;
-   padding: 0
+ .ReplayFreecamTouchControls,
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap {
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 175. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1078-L1081` → after: `L11057-L11058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11057-L11058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11057-L11058) · [Before (L1078-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1078-L1081)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows li {
-   align-items: baseline;
-   display: flex;
-   gap: .4rem
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
+   pointer-events: auto
```

#### 176. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1084-L1085` → after: `L11061-L11062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11061-L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11061-L11062) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1084-L1085)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .RejectedThumbnail .RejectedThumbnailDetails .RejectedThumbnailPolicyRows li .svg-inline--fa {
-   color: #f39898
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   --touch-unit: 1rem
```

#### 177. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1088-L1089` → after: `L11065-L11068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11065-L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11065-L11068) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1088-L1089)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailRejectionNotice .ThumbnailRejectionNoticeButton {
-   min-width: 8rem
+ @supports(width:1cqw) {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
+   }
```

#### 178. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1092` → after: `L11071-L11072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11071-L11072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11071-L11072) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1092)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid {
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   bottom: 50vh;
```

#### 179. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1094-L1096` → after: `L11074-L11079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11074-L11079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11074-L11079) · [Before (L1094-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1094-L1096)

```diff
-   flex-wrap: wrap;
-   gap: .5rem;
-   padding-bottom: .5rem
+   flex-direction: column;
+   gap: calc(var(--touch-unit)*.75);
+   pointer-events: none;
+   position: absolute;
+   right: calc(var(--touch-unit)*1.25);
+   transform: translateY(50%)
```

#### 180. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1099` → after: `L11082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11082) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1099)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem {
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
```

#### 181. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1101-L1102` → after: `L11084-L11085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11084-L11085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11084-L11085) · [Before (L1101-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1101-L1102)

```diff
-   box-sizing: border-box;
-   cursor: pointer;
+   background-color: rgba(29, 37, 64, .6);
+   border: none;
```

#### 182. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1104` → after: `L11087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11087) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1104)

```diff
-   height: 5rem;
+   height: calc(var(--touch-unit)*3.5);
```

#### 183. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1106` → after: `L11089-L11090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11089-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11089-L11090) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1106)

```diff
-   overflow: hidden;
+   padding: 0;
+   pointer-events: auto;
```

#### 184. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1108-L1109` → after: `L11092-L11096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11092-L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11092-L11096) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1108-L1109)

```diff
-   width: 8rem;
-   z-index: 0
+   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none;
+   width: calc(var(--touch-unit)*3.5)
```

#### 185. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1112-L1116` → after: `L11099-L11101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11099-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11099-L11101) · [Before (L1112-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1112-L1116)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .SchematicImageContainer,
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem img {
-   height: 100%;
-   object-fit: cover;
-   width: 100%
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa {
+   paint-order: stroke fill
```

#### 186. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1119-L1127` → after: `L11104-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11104-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11104-L11109) · [Before (L1119-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1119-L1127)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem:after {
-   border: 2px solid transparent;
-   border-radius: inherit;
-   content: "";
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   transition: border-color .15s;
-   z-index: 3
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa path:only-of-type {
+   stroke: #000;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 187. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1130-L1132` → after: `L11112-L11116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11112-L11116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11112-L11116) · [Before (L1130-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1130-L1132)

```diff
- @media(hover:hover) {
-   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem:hover:after {
-     border-color: #2e3a66
+ @media(pointer:coarse) {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 188. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1136-L1143` → after: `L11120-L11121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11120-L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11120-L11121) · [Before (L1136-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1136-L1143)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.pad-focused:after {
-   border-color: #2e3a66
- }
- 
- @media(hover:none) {
-   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem:active:after {
-     border-color: #2e3a66
-   }
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:active {
+   background-color: rgba(29, 37, 64, .85)
```

#### 189. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1146-L1147` → after: `L11124-L11125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11124-L11125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11124-L11125) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1146-L1147)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.ThumbnailGridItemSelected:after {
-   border-color: #ffb914
+ .TouchKeysRound .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   border-radius: 50%
```

#### 190. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1150-L1151` → after: `L11128-L11131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11128-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11128-L11131) · [Before (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1150-L1151)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem.ThumbnailGridItemPending {
-   cursor: not-allowed
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalIcon {
+   color: #fff;
+   font-size: calc(var(--touch-unit)*2);
+   pointer-events: none
```

#### 191. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1154-L1161` → after: `L11134-L11136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11134-L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11134-L11136) · [Before (L1154-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1154-L1161)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailGridItemLabel {
-   background-color: rgba(57, 73, 128, .5);
-   bottom: 0;
-   font-size: .7rem;
-   left: 0;
-   max-width: 100%;
-   overflow-x: hidden;
-   padding: .1rem .5rem;
+ .SpectatorViewCatcher {
+   inset: 0;
+   pointer-events: auto;
```

#### 192. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1163-L1166` → after: `L11138-L11139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11138-L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11138-L11139) · [Before (L1163-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1163-L1166)

```diff
-   text-align: start;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   z-index: 2
+   touch-action: none;
+   z-index: 0
```

#### 193. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1169-L1170` → after: `L11142-L11143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11142-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11142-L11143) · [Before (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1169-L1170)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailUnapprovedIcon {
-   background-color: rgba(23, 29, 51, .6);
+ .SpectatorBannerLayer {
+   align-items: center;
```

#### 194. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1172-L1189` → after: `L11145-L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11145-L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11145-L11147) · [Before (L1172-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1172-L1189)

```diff
-   font-size: 1rem;
-   left: .2rem;
-   padding: .2rem .3rem;
-   position: absolute;
-   top: .2rem;
-   z-index: 1
- }
- 
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailDefaultLabel {
-   font-weight: 800
- }
- 
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailGridItem .ThumbnailPendingLabel {
-   color: #ffb914
- }
- 
- ... (2 more removed lines; see GitHub link above)
+   flex-direction: column;
+   inset: 0;
+   pointer-events: none;
```

#### 195. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1191-L1193` → after: `L11149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11149) · [Before (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1191-L1193)

```diff
-   right: .2rem;
-   top: calc(.2rem + var(--boxOffset, 0px));
-   z-index: 4
+   z-index: 6
```

#### 196. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1196-L1203` → after: `L11152-L11155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11152-L11155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11152-L11155) · [Before (L1196-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1196-L1203)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile {
-   border: 2px dashed #a4a4a4;
-   box-sizing: border-box;
-   color: #adadad;
-   flex-direction: column;
-   font-size: 1.3rem;
-   gap: .3rem;
-   transition: border-color .15s, color .15s
+ .SpectatorRibbon {
+   background: linear-gradient(90deg, transparent, rgba(23, 29, 51, .6) 15%, rgba(23, 29, 51, .6) 85%, transparent);
+   margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
+   padding: .4rem 2.5rem
```

#### 197. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1206-L1207` → after: `L11158-L11165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11158-L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11158-L11165) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1206-L1207)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:after {
-   content: none
+ .SpectatorRibbon .SpectatorRibbonTitle {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   font-size: 1.9rem;
+   gap: .5rem;
+   letter-spacing: .08em;
+   text-transform: uppercase
```

#### 198. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1210-L1213` → after: `L11168-L11171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11168-L11171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11168-L11171) · [Before (L1210-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1210-L1213)

```diff
- @media(hover:hover) {
-   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:hover {
-     border-color: #ffb914;
-     color: #ffb914
+ @media(orientation:portrait)and (max-width:600px) {
+   .SpectatorRibbon {
+     margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + 15.25rem + 44px);
+     padding: .3rem 1.5rem
```

#### 199. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1217-L1219` → after: `L11174-L11176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11174-L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11174-L11176) · [Before (L1217-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1217-L1219)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile.pad-focused {
-   border-color: #ffb914;
-   color: #ffb914
+   .SpectatorRibbon .SpectatorRibbonTitle {
+     font-size: 1.4rem
+   }
```

#### 200. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1222-L1226` → after: `L11179-L11186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11179-L11186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11179-L11186) · [Before (L1222-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1222-L1226)

```diff
- @media(hover:none) {
-   .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile:active {
-     border-color: #ffb914;
-     color: #ffb914
-   }
+ .SpectatorControlsBar {
+   align-items: center;
+   display: flex;
+   flex-direction: row;
+   flex-wrap: wrap;
+   gap: max(12px, .75rem);
+   justify-content: center;
+   pointer-events: auto
```

#### 201. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1229-L1233` → after: `L11189-L11190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11189-L11190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11189-L11190) · [Before (L1229-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1229-L1233)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile .ThumbnailGridItemLabel {
-   background-color: transparent;
-   font-size: .75rem;
-   padding: 0;
-   position: static
+ .SpectatorControlsBar .SpectatorButton {
+   font-size: max(13px, .95rem)
```

#### 202. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1236-L1238` → after: `L11193-L11198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11193-L11198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11193-L11198) · [Before (L1236-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1236-L1238)

```diff
- .SchematicPage .ThumbnailSection .ThumbnailGrid .ThumbnailUploadTile.ThumbnailUploadTileDisabled {
-   cursor: not-allowed;
-   opacity: .5
+ @media(pointer:coarse) {
+   .SpectatorControlsBar .SpectatorButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(max(12px, .75rem)/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
```

#### 203. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1241-L1242` → after: `L11201-L11202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11201-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11201-L11202) · [Before (L1241-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1241-L1242)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup {
-   --popupPadding: 1.5rem
+ .SpectatorControlsBar .SpectatorButton .ButtonBody {
+   overflow: hidden
```

#### 204. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1245` → after: `L11205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11205) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1245)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm {
+ .SpectatorControlsBar .SpectatorButtonInner {
```

#### 205. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1248-L1253` → after: `L11208-L11211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11208-L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11208-L11211) · [Before (L1248-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1248-L1253)

```diff
-   flex-direction: column;
-   gap: .75rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .PopupHeader {
-   align-self: stretch
+   gap: .4rem;
+   justify-content: center;
+   min-height: max(34px, 2.2rem);
+   white-space: nowrap
```

#### 206. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1256-L1262` → after: `L11214-L11216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11214-L11216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11214-L11216) · [Before (L1256-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1256-L1262)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer {
-   --boxEdgeWidth: 2px;
-   --boxEdgeColour: #e94646;
-   min-height: 3rem;
-   overflow: hidden;
-   position: relative;
-   width: 16rem
+ .SpectatorControlsBar .SpectatorButtonKey {
+   font-size: .75rem;
+   margin-bottom: 0
```

#### 207. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1265-L1268` → after: `L11219-L11220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11219-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11219-L11220) · [Before (L1265-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1265-L1268)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer .ThumbnailDeleteConfirmImage {
-   display: block;
-   object-fit: cover;
-   width: 100%
+ .SpectatorControlsBar .SpectatorIconButton .ButtonBody {
+   padding: 0
```

#### 208. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1271-L1283` → after: `L11223-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11223-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11223-L11225) · [Before (L1271-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1271-L1283)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmImageContainer .ThumbnailGridItemLabel {
-   background-color: rgba(57, 73, 128, .5);
-   bottom: 0;
-   font-size: 2rem;
-   left: 0;
-   max-width: 100%;
-   overflow-x: hidden;
-   padding: .1rem .5rem;
-   position: absolute;
-   text-align: start;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   z-index: 2
+ .SpectatorControlsBar .SpectatorIconButton .SpectatorButtonInner {
+   min-height: max(30px, 1.9rem);
+   width: max(30px, 1.9rem)
```

#### 209. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1286-L1289` → after: `L11228-L11229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11228-L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11228-L11229) · [Before (L1286-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1286-L1289)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmSubtitle {
-   color: #d2d2d2;
-   font-size: 1rem;
-   text-align: center
+ .SpectatorControlsBar .SpectatorPlayAgain {
+   font-size: max(15px, 1.15rem)
```

#### 210. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1292-L1294` → after: `L11232-L11233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11232-L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11232-L11233) · [Before (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1292-L1294)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmButtons {
-   display: flex;
-   gap: .75rem
+ .SpectatorControlsBar .SpectatorPlayAgain .SpectatorButtonInner {
+   min-height: max(40px, 2.6rem)
```

#### 211. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1396-L1400` → after: `L11335-L11339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11335-L11339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11335-L11339) · [Before (L1396-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1396-L1400)

```diff
- .SchematicPage .TexturePackSection .TexturePackList {
-   grid-gap: .6rem;
-   display: grid;
-   gap: .6rem;
-   grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr))
+ .LobbyLeaderboardPage {
+   display: flex;
+   flex: 1 1;
+   flex-direction: column;
+   min-height: 0
```

#### 212. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1403-L1405` → after: `L11342-L11353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11342-L11353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11342-L11353) · [Before (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1403-L1405)

```diff
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack {
-   height: auto;
-   width: auto
+ .LobbyLeaderboardPage .LobbyLeaderboard {
+   align-items: flex-start;
+   border-bottom: var(--menuBleed-bottom, 0) solid transparent;
+   border-left: var(--menuBleed-left, 0) solid transparent;
+   border-right: var(--menuBleed-right, 0) solid transparent;
+   flex: 1 1 auto;
+   margin-bottom: calc(var(--menuBleed-bottom, 0px)*-1);
+   margin-left: calc(var(--menuBleed-left, 0px)*-1);
+   margin-right: calc(var(--menuBleed-right, 0px)*-1);
+   min-height: 0;
+   overflow: auto;
+   scroll-padding-top: 3rem
```

#### 213. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1408-L1409` → after: `L11356-L11358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11356-L11358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11356-L11358) · [Before (L1408-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1408-L1409)

```diff
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackName {
-   font-size: .95rem
+ .LobbyLeaderboardPage .LobbyLeaderboard table {
+   border-collapse: separate;
+   border-spacing: 0
```

#### 214. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1412-L1413` → after: `L11361-L11482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11361-L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11361-L11482) · [Before (L1412-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1412-L1413)

```diff
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackAuthor {
-   display: none
+ .LobbyLeaderboardPage .LobbyLeaderboard thead th {
+   position: sticky;
+   top: 0;
+   z-index: 3
+ }
+ 
+ .LobbyLeaderboard {
+   background-color: #2e3a66;
+   display: flex;
+   flex: none;
+   font-size: 1.25rem;
+   overflow-x: auto;
+   width: 100%
+ }
+ 
+ .LobbyManage .LobbyLeaderboard {
+ ... (106 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1416` → after: `L11485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11485) · [Before (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1416)

```diff
- .LabeledInput.GameCategory .GameCategoryOptions {
+ .LobbyLeaderboard table tbody tr td .PlayerPfpAndName {
```

#### 216. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1421-L1424` → after: `L11488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11488) · [Before (L1421-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1421-L1424)

```diff
-   flex-wrap: wrap;
-   gap: .4rem;
-   max-width: 32rem;
-   padding: .4rem
+   gap: .5em
```

#### 217. `bundles/bloxd.io/chunks/css/149.css` (Changed code · before: `L1427-L1428` → after: `L11491-L11527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870R11491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d1d88e9a807efe78ab55299a590fbd9aa86d628a8f36888d132106077fe65870) · [After (L11491-L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/149.css#L11491-L11527) · [Before (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/149.css#L1427-L1428)

```diff
- .LabeledInput.GameCategory .GameCategoryOptions .SecondaryButton {
-   font-size: 1.1rem
+ .LobbyLeaderboard table tbody tr td.LobbyLeaderboardNameColumn {
+   overflow: hidden
+ }
+ 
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
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/150.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/150.css` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776)

#### 1. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L1` → after: `L1-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L1-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L1-L63) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L1)

```diff
- .LegalPage .GiftCardPageBody {
+ .Table {
+   border-collapse: collapse;
+   width: 100%
+ }
+ 
+ .MatchStat {
+   flex-direction: column;
+   padding: .35rem .5rem
+ }
+ 
+ .MatchStat,
+ .MatchStat b {
+   align-items: center;
+   display: flex
+ }
+ 
+ ... (47 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L6-L74` → after: `L85-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L85-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L85-L132) · [Before (L6-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L6-L74)

```diff
-   gap: 2rem;
-   line-height: 1.5;
-   margin: 0 auto;
-   max-width: 64rem;
-   padding-bottom: 2rem
- }
- 
- .LegalPage .GiftCardPageBody h2 {
-   margin: 0
- }
- 
- .LegalPage .GiftCardPageBody ol,
- .LegalPage .GiftCardPageBody ul {
-   color: #f6f6f6;
-   margin: .8rem 0 0;
-   padding-left: 1.6rem
- ... (53 more removed lines; see GitHub link above)
+   gap: .5em;
+   margin: 0;
+   white-space: nowrap
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader .MatchBoardMeta {
+   color: #d2d2d2;
+   display: flex;
+   font-size: 1rem;
+   gap: 1rem;
+   margin-left: auto;
+   white-space: nowrap
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader .MatchBoardClose {
+   flex: none
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L78-L110` → after: `L136-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L136-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L136-L170) · [Before (L78-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L78-L110)

```diff
- .LegalPage .GiftCardPageBody .GiftCardPicker .GiftCardConsent .Label {
-   flex: 1 1;
-   justify-content: flex-start;
-   text-align: left
- }
- 
- .LegalPage .GiftCardPageBody .GiftCardPicker .GiftCardConsent.GiftCardConsentReminded {
-   animation: GiftCardConsentRemind .4s ease-in-out 2
- }
- 
- @media(prefers-reduced-motion:reduce) {
-   .LegalPage .GiftCardPageBody .GiftCardPicker .GiftCardConsent.GiftCardConsentReminded {
-     animation: GiftCardConsentRemindStill 2s linear
-   }
- }
- 
- ... (17 more removed lines; see GitHub link above)
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td,
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th {
+   padding: .3em .6em;
+   text-align: right;
+   white-space: nowrap
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td:first-child,
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th:first-child {
+   text-align: left;
+   width: auto
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable td:not(:first-child),
+ .MatchBoardOverlay .MatchBoard .MatchBoardTable th:not(:first-child) {
+   width: 2.6em
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L113` → after: `L173-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L173-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L173-L242) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L113)

```diff
-   flex-direction: column;
+   font-size: 1.25em;
+   gap: .5em;
+   justify-content: space-between
+ }
+ 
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
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L115-L450` → after: `L244-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L244-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L244-L249) · [Before (L115-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L115-L450)

```diff
-   list-style: none;
-   margin: 0;
-   padding: 0;
-   width: 100%
- }
- 
- .LegalPage .GiftCardPageBody .GiftCardCodes .GiftCardCode,
- .LegalPage .GiftCardPageBody .GiftCardCodes .GiftCardCodesReference {
-   display: flex;
-   flex-direction: column;
-   gap: .3rem;
-   width: 100%
- }
- 
- .LegalPage .GiftCardPageBody .GiftCardCodes .GiftCardCodeStatus,
- .LegalPage .GiftCardPageBody .GiftCardCodes .GiftCardCodeWait {
- ... (320 more removed lines; see GitHub link above)
+   justify-content: space-between;
+   padding: .4rem .9rem
+ }
+ 
+ .LobbyStatusContainer {
+   display: flex;
```

#### 6. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L457-L517` → after: `L519-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L519-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L519-L546) · [Before (L457-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L457-L517)

```diff
-   transition: background-color .2s;
-   z-index: 2
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError {
- ... (45 more removed lines; see GitHub link above)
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
+   left: 0;
+   position: absolute;
+   top: 0;
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L519-L526` → after: `L548-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L548-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L548-L577) · [Before (L519-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L519-L526)

```diff
-   display: flex;
-   font-size: 1.2rem;
-   gap: .4rem;
-   justify-content: center;
-   padding: .2rem .5rem
- }
- 
- .LabeledInput .Label.ClickableLabel {
+   opacity: .4
+ }
+ 
+ .MapVoteStrip .MapVoteCards[hidden] {
+   display: none
+ }
+ 
+ .MapVoteStrip .MapAddPrice {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: inline-flex;
+   flex-shrink: 0;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   gap: .25em
+ }
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L528` → after: `L579-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L579-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L579-L593) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L528)

```diff
-   position: relative
+   display: flex;
+   flex-shrink: 0;
+   font: inherit;
+   font-size: .9em;
+   font-weight: 700;
+   gap: .35em;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: .2em .55em;
+   position: relative;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   white-space: nowrap
```

#### 9. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L532` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L597) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L532)

```diff
-   .LabeledInput .Label.ClickableLabel:before {
+   .MapVoteStrip .MapVoteHeader .MapAddHeaderButton:before {
```

#### 10. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L539-L546` → after: `L604-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L604-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L604-L690) · [Before (L539-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L539-L546)

```diff
- .LabeledInput .TextInput,
- .LabeledInput input[type=number] {
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   font-size: 1.2rem;
-   padding: .5rem;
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
+ ... (71 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L550-L561` → after: `L694-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L694-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L694-L702) · [Before (L550-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L550-L561)

```diff
- .LabeledInput input[type=number] {
-   width: 7rem
- }
- 
- .LabeledInput .BloxdDropdownControl {
-   align-items: center;
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   font-size: 1.2rem;
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapImage {
+   aspect-ratio: 2/1;
+   background: #171d33;
+   display: block;
+   overflow: hidden
+ }
+ 
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapImage img {
+   display: block;
```

#### 12. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L563-L575` → after: `L704-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L704-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L704-L870) · [Before (L563-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L563-L575)

```diff
-   padding: 0 2rem 0 .5rem;
-   text-align: left
- }
- 
- .LabeledInput .Dropdown-option {
-   font-size: 1.2rem;
-   text-align: left
- }
- 
- .LabeledInput .OtherInput {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
+   object-fit: cover;
+   width: 100%
+ }
+ 
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap .MapAddPickerMapName {
+   font-size: .9em;
+   font-weight: 800;
+   overflow: hidden;
+   padding: .25em .45em;
+   text-overflow: ellipsis;
+   white-space: nowrap
+ }
+ 
+ @media(hover:hover) {
+   .MapVoteStrip .MapAddPicker .MapAddPickerMap:hover {
+     --boxBackground: #394980;
+ ... (151 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L578-L583` → after: `L873-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L873-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L873-L1129) · [Before (L578-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L578-L583)

```diff
-   justify-content: center;
-   padding: 0 1rem
- }
- 
- .SwitchContainer {
-   align-items: center;
+   flex-shrink: 0;
+   font: inherit;
+   font-weight: 700;
+   gap: .4em;
+   letter-spacing: inherit;
+   line-height: inherit;
+   margin: 0;
+   padding: .2em .5em;
+   position: relative;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit
+ }
+ 
+ @media(pointer:coarse) {
+   .MapVoteStrip .MapVoteHeader .MapVoteHide:before {
+ ... (241 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L585-L590` → after: `L1131-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L1131-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L1131-L1475) · [Before (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L585-L590)

```diff
-   display: inline-flex
- }
- 
- .SwitchContainer.SwitchContainerDisabled {
-   cursor: default;
-   pointer-events: none
+   display: flex;
+   flex-direction: column;
+   min-width: 0;
+   overflow: hidden;
+   position: relative;
+   text-align: left;
+   transition: background-color .12s, border-color .12s
+ }
+ 
+ @media(hover:hover) {
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover {
+     --boxBackground: #394980;
+     --boxEdgeColour: #d2d2d2
+   }
+ 
+   .MapVoteStrip .MapVoteCard:not(.Mine):hover .MapVoteCardImage .SchematicImageContainer,
+ ... (329 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L692-L703` → after: `L1577-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L1577-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L1577-L1581) · [Before (L692-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L692-L703)

```diff
- .CopyTextRow {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   max-width: 100%
- }
- 
- .CopyTextRow .CopyTextRowText {
-   background-color: #394980;
-   border-color: #1a2139 #6578ba #6578ba #1a2139;
-   border-style: solid;
-   border-width: .2rem;
+ .MatchDeathCard {
+   --team: #f39898;
+   --cardWidth: 36rem;
+   display: flex;
+   flex-direction: column;
```

#### 16. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L705-L709` → after: `L1583-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L1583-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L1583-L1646) · [Before (L705-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L705-L709)

```diff
-   margin-right: 1.5rem;
-   overflow-x: auto;
-   padding: .5rem;
-   -webkit-user-select: all;
-   user-select: all;
+   gap: .6rem;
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
+ ... (48 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L713-L723` → after: `L1650-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L1650-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/150.css#L1650-L1656) · [Before (L713-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/150.css#L713-L723)

```diff
- .CopyTextRow .CopyTextRowButton {
-   flex-shrink: 0
- }
- 
- @media(pointer:coarse) {
-   .CopyTextRow .CopyTextRowButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
+ .MatchDeathCard .MatchDeathWho .MatchDeathDetail {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   font-size: .95em;
+   gap: .4em
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/151.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/151.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015)

#### 1. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L1-L107` → after: `L1-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L1-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/151.css#L1-L41) · [Before (L1-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/151.css#L1-L107)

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

#### 2. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L112-L135` → after: `L46-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L46-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/151.css#L46-L76) · [Before (L112-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/151.css#L112-L135)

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

#### 3. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L137-L142` → after: `L78-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L78-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/151.css#L78-L100) · [Before (L137-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/151.css#L137-L142)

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

#### 4. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L224-L536` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/151.css#L106) · [Before (L224-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/151.css#L224-L536)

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

#### 5. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L638-L640` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/151.css#L208) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/151.css#L638-L640)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
+ .FloatingActions {
```

#### 6. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L642` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L210-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/151.css#L210-L221) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/151.css#L642)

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

#### 7. `bundles/bloxd.io/chunks/css/151.css` (Changed code · before: `L644-L748` → after: `L223-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-dd90437d2091ef3ce7bcd32505a93b976f390e7f89147d88c1bf3d42cdd1f015) · [After (L223-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/151.css#L223-L257) · [Before (L644-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/151.css#L644-L748)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/152.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/152.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15adb1fa4efec4a2538609b48f7953b0b1875c0a536b8b78710790bad2f639c4)

#### 1. `bundles/bloxd.io/chunks/css/152.css` (Changed code · before: `L726-L729` → after: `L1396-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15adb1fa4efec4a2538609b48f7953b0b1875c0a536b8b78710790bad2f639c4R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15adb1fa4efec4a2538609b48f7953b0b1875c0a536b8b78710790bad2f639c4) · [After (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/152.css#L1396-L1397) · [Before (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/152.css#L726-L729)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
-   align-items: stretch;
+ .SchematicPage .TexturePackSection .TexturePackList {
+   grid-gap: .6rem;
```

#### 2. `bundles/bloxd.io/chunks/css/152.css` (Changed code · before: `L731-L836` → after: `L1399-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15adb1fa4efec4a2538609b48f7953b0b1875c0a536b8b78710790bad2f639c4R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-15adb1fa4efec4a2538609b48f7953b0b1875c0a536b8b78710790bad2f639c4) · [After (L1399-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/152.css#L1399-L1429) · [Before (L731-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/152.css#L731-L836)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/css/155.css` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/css/155.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2576a006c11cfc8a84102ca1b546c5ad4c2896b6e8853a41c86c6ce79bc73bf)

#### 1. `bundles/bloxd.io/chunks/css/155.css` (Changed code · before: `L1` → after: `L1-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2576a006c11cfc8a84102ca1b546c5ad4c2896b6e8853a41c86c6ce79bc73bfR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2576a006c11cfc8a84102ca1b546c5ad4c2896b6e8853a41c86c6ce79bc73bf) · [After (L1-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/155.css#L1-L28) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/155.css#L1)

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

#### 2. `bundles/bloxd.io/chunks/css/155.css` (Changed code · before: `L5-L19` → after: `L32-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2576a006c11cfc8a84102ca1b546c5ad4c2896b6e8853a41c86c6ce79bc73bfR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2576a006c11cfc8a84102ca1b546c5ad4c2896b6e8853a41c86c6ce79bc73bf) · [After (L32-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/155.css#L32-L108) · [Before (L5-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/155.css#L5-L19)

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

#### 3. `bundles/bloxd.io/chunks/css/155.css` (Changed code · before: `L24` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2576a006c11cfc8a84102ca1b546c5ad4c2896b6e8853a41c86c6ce79bc73bfR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2576a006c11cfc8a84102ca1b546c5ad4c2896b6e8853a41c86c6ce79bc73bf) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/css/155.css#L113) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/css/155.css#L24)

```diff
-   .ShaderPackPublishPage .ShaderPackPublishBack .BackButton:before {
+   .LabeledInput .Label.ClickableLabel:before {
```
