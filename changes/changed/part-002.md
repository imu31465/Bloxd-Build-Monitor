# Changed — Bundle Modifications Report (Part 002 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `2 / 87` (**363** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/css/110.css` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/css/110.css` (549 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc)

#### 385. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2484-L2500` → after: `L2212-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2212-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2212-L2216) · [Before (L2484-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2484-L2500)

```diff
- .WorldSocialPopup .WorldSocialLoadFailed {
-   background: none;
-   background-color: rgba(57, 73, 128, .4);
-   border: none;
-   border-radius: 0;
-   box-sizing: content-box;
-   color: inherit;
-   color: #cfcfcf;
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: .5rem .75rem;
-   text-align: inherit;
-   text-shadow: inherit;
- ... (1 more removed lines; see GitHub link above)
+ .StudioAiNextChangePeekText {
+   min-width: 0;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 386. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2503-L2505` → after: `L2219-L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2219-L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2219-L2226) · [Before (L2503-L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2503-L2505)

```diff
- .WorldSocialPopup .WorldSocialLoadFailed:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
+ .StudioAiAnswerText .StudioAiJourneyStrip {
+   grid-gap: .75rem;
+   display: grid;
+   gap: .75rem;
+   grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
+   list-style: none;
+   margin: .75rem 0 .5rem;
+   padding: 0
```

#### 387. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2508` → after: `L2229-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2229-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2229-L2232) · [Before (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2508)

```diff
- .WorldSocialPopup .WorldSocialSection {
+ .StudioAiJourneyStep {
+   background-color: rgba(57, 73, 128, .4);
+   border: 1px solid hsla(0, 0%, 95%, .1);
+   border-left: .3rem solid #a4a4a4;
```

#### 388. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2511` → after: `L2235-L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2235-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2235-L2237) · [Before (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2511)

```diff
-   gap: .5rem
+   gap: .4rem;
+   padding: .5rem .75rem;
+   position: relative
```

#### 389. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2514-L2517` → after: `L2240-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2240-L2241) · [Before (L2514-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2514-L2517)

```diff
- .WorldSocialPopup .WorldSocialSection .WorldSocialLoading {
-   display: flex;
-   justify-content: center;
-   padding: 1rem
+ .StudioAiJourneyStep:has(>button.StudioAiJourneyStepOpen:hover) {
+   background-color: rgba(57, 73, 128, .6)
```

#### 390. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2520-L2521` → after: `L2244-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2244-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2244-L2245) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2520-L2521)

```diff
- .WorldSocialPopup .WorldSocialSection .PlayerRows .WorldSocialCanJoin {
-   color: #1dd06d
+ .StudioAiJourneyStep:has(>button.StudioAiJourneyStepOpen:focus-visible) {
+   outline: 2px solid #85baff
```

#### 391. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2524-L2526` → after: `L2248-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2248-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2248-L2249) · [Before (L2524-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2524-L2526)

```diff
- .WorldSocialPopup .WorldSocialSection .PlayerRows .WorldSocialInvite {
-   flex-shrink: 0;
-   font-size: 1.1rem
+ .StudioAiJourneyStep-good {
+   border-left-color: #1dd06d
```

#### 392. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2529-L2534` → after: `L2252-L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2252-L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2252-L2257) · [Before (L2529-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2529-L2534)

```diff
- @media(pointer:coarse) {
-   .WorldSocialPopup .WorldSocialSection .PlayerRows .WorldSocialInvite {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioAiJourneyStep-okay {
+   border-left-color: #85baff
+ }
+ 
+ .StudioAiJourneyStep-weak {
+   border-left-color: #fcd373
```

#### 393. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2537` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2260) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2537)

```diff
- .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests {
+ .StudioAiJourneyStepOpen {
```

#### 394. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2542-L2543` → after: `L2264-L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2264-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2264-L2265) · [Before (L2542-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2542-L2543)

```diff
-   color: #cfcfcf;
-   cursor: pointer;
+   display: flex;
+   flex-direction: column;
```

#### 395. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2545-L2547` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2267) · [Before (L2545-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2545-L2547)

```diff
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0 0 0 .6rem;
+   gap: .15rem;
```

#### 396. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2549-L2568` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2269) · [Before (L2549-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2549-L2568)

```diff
-   position: relative;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
- }
- 
- @media(hover:hover) {
-   .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests:hover {
-     color: #fff
-   }
- }
- 
- .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests.pad-focused {
-   color: #fff
- }
- 
- ... (4 more removed lines; see GitHub link above)
+   text-align: left
```

#### 397. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2571-L2573` → after: `L2272-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2272-L2273) · [Before (L2571-L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2571-L2573)

```diff
- .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
+ button.StudioAiJourneyStepOpen {
+   cursor: pointer
```

#### 398. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2576-L2581` → after: `L2276-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2276-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2276-L2277) · [Before (L2576-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2576-L2581)

```diff
- @media(pointer:coarse) {
-   .WorldSocialPopup .WorldSocialSection .SocialSectionTitle .SocialSectionTitleMeta .WorldSocialMoreRequests:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ button.StudioAiJourneyStepOpen:focus-visible {
+   outline: none
```

#### 399. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2584-L2587` → after: `L2280-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2280-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2280-L2283) · [Before (L2584-L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2584-L2587)

```diff
- .WorldSocialPopup .WorldSocialSection .WorldSocialEmpty {
-   color: #cfcfcf;
-   padding: .5rem;
-   text-align: center
+ button.StudioAiJourneyStepOpen:after {
+   content: "";
+   inset: 0;
+   position: absolute
```

#### 400. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2590` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2286) · [Before (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2590)

```diff
- .WorldSocialLinkRow {
+ .StudioAiJourneyStepTitle {
```

#### 401. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2594` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2292) · [Before (L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2594)

```diff
-   min-height: 2.75rem
+   justify-content: space-between
```

#### 402. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2597-L2601` → after: `L2295-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2295-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2295-L2297) · [Before (L2597-L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2597-L2601)

```diff
- .WorldSocialLinkRow.WorldSocialLinkRowMessage {
-   background-color: rgba(57, 73, 128, .4);
-   border-radius: 0;
-   color: #cfcfcf;
-   padding: .5rem .75rem
+ .StudioAiJourneyStepReason {
+   font-size: 1rem;
+   line-height: 1.35
```

#### 403. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2604` → after: `L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2300) · [Before (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2604)

```diff
- .WorldSocialLinkRow .WorldSocialCodeLabel {
+ .StudioAiJourneyStepTypical {
```

#### 404. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2606-L2622` → after: `L2302-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2302-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2302-L2303) · [Before (L2606-L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2606-L2622)

```diff
-   white-space: nowrap
- }
- 
- .WorldSocialLinkRow .WorldSocialLink {
-   background-color: #303a59;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-sizing: border-box;
-   color: #f2f2f2;
-   flex: 1 1;
-   font: inherit;
-   font-size: .95rem;
-   height: 2.75rem;
-   min-width: 0;
-   outline: none;
-   padding: 0 .6rem;
- ... (1 more removed lines; see GitHub link above)
+   font-size: .9rem;
+   line-height: 1.35
```

#### 405. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2625-L2626` → after: `L2306-L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2306-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2306-L2313) · [Before (L2625-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2625-L2626)

```diff
- .WorldSocialLinkRow .WorldSocialLink:focus {
-   border-color: #ffb914
+ .StudioAiJourneyStepLinks {
+   display: flex;
+   flex-wrap: wrap;
+   font-size: 1rem;
+   gap: .3rem;
+   pointer-events: none;
+   position: relative;
+   z-index: 1
```

#### 406. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2629-L2632` → after: `L2316-L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2316-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2316-L2323) · [Before (L2629-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2629-L2632)

```diff
- @media(pointer:coarse) {
-   .WorldSocialLinkRow .WorldSocialLink {
-     height: 44px
-   }
+ .StudioAiJourneyStepLinks .StudioAiStatChip {
+   flex-wrap: wrap;
+   margin: 0;
+   max-width: 100%;
+   pointer-events: auto;
+   row-gap: 0;
+   text-align: left;
+   white-space: normal
```

#### 407. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2635` → after: `L2326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2326) · [Before (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2635)

```diff
- .WorldSocialLinkRow .WorldSocialCopy {
+ .StudioAiJourneyVerdict {
```

#### 408. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2640-L2645` → after: `L2335-L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2335-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2335-L2337) · [Before (L2640-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2640-L2645)

```diff
- @media(pointer:coarse) {
-   .WorldSocialLinkRow .WorldSocialCopy {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioAiJourneyVerdict-good {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
```

#### 409. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2648-L2652` → after: `L2340-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2340-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2340-L2342) · [Before (L2648-L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2648-L2652)

```diff
- .WorldSocialTiles {
-   grid-gap: .5rem;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(4, minmax(0, 1fr))
+ .StudioAiJourneyVerdict-okay {
+   background-color: rgba(133, 186, 255, .15);
+   color: #85baff
```

#### 410. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2655-L2658` → after: `L2345-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2345-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2345-L2347) · [Before (L2655-L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2655-L2658)

```diff
- @media(max-width:600px)and (orientation:portrait) {
-   .WorldSocialTiles {
-     grid-template-columns: repeat(2, minmax(0, 1fr))
-   }
+ .StudioAiJourneyVerdict-weak {
+   background-color: hsla(42, 96%, 72%, .15);
+   color: #fcd373
```

#### 411. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2661` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2350) · [Before (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2661)

```diff
- .WorldSocialTiles .WorldSocialTile {
+ .StudioAiStatChip {
```

#### 412. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2665-L2672` → after: `L2353-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2353-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2353-L2356) · [Before (L2665-L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2665-L2672)

```diff
-   border: 3px solid transparent;
-   border-radius: 0;
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
-   cursor: pointer;
-   display: flex;
-   flex-direction: column;
+   border: 1px solid hsla(0, 0%, 95%, .1);
+   color: #85baff;
+   display: inline-flex;
+   flex-wrap: wrap;
```

#### 413. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2674-L2713` → after: `L2358-L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2358-L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2358-L2365) · [Before (L2674-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2674-L2713)

```diff
-   gap: .3rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   min-height: 2.75rem;
-   padding: .6rem .4rem;
-   text-align: inherit;
-   text-align: center;
-   text-shadow: inherit;
-   text-transform: inherit;
-   transition: border-color .2s
- }
- 
- @media(pointer:coarse) {
-   .WorldSocialTiles .WorldSocialTile {
-     box-sizing: border-box;
- ... (24 more removed lines; see GitHub link above)
+   font-size: .9em;
+   gap: 0 .3rem;
+   line-height: 1.5;
+   margin: 0 .15rem;
+   max-width: 100%;
+   padding: 0 .45rem;
+   vertical-align: baseline;
+   white-space: nowrap
```

#### 414. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2716-L2718` → after: `L2368-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2368-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2368-L2369) · [Before (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2716-L2718)

```diff
- .WorldSocialTiles .WorldSocialTile.WorldSocialTileSelected {
-   background-color: #394980;
-   border-color: #ffb914
+ .StudioAiStatChip svg {
+   font-size: .85em
```

#### 415. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2721-L2722` → after: `L2372-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2372-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2372-L2374) · [Before (L2721-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2721-L2722)

```diff
- .WorldSocialTiles .WorldSocialTile.WorldSocialTileSelected .WorldSocialTileIcon {
-   color: #ffb914
+ .StudioAiStatChipName {
+   color: #cfcfcf;
+   font-size: .85em
```

#### 416. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2725-L2730` → after: `L2377-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2377-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2377-L2378) · [Before (L2725-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2725-L2730)

```diff
- @media(max-height:500px)and (orientation:landscape), (max-width:600px)and (orientation:portrait) {
-   .WorldSocialTiles .WorldSocialTile {
-     flex-direction: row;
-     padding: .4rem .5rem;
-     text-align: left
-   }
+ button.StudioAiStatChip {
+   cursor: pointer
```

#### 417. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2733-L2735` → after: `L2381-L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2381-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2381-L2384) · [Before (L2733-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2733-L2735)

```diff
- .WorldSocialTiles .WorldSocialTile .WorldSocialTileIcon {
-   color: #cfcfcf;
-   font-size: 1.25rem
+ button.StudioAiStatChip:focus-visible,
+ button.StudioAiStatChip:hover {
+   background-color: rgba(57, 73, 128, .6);
+   color: #fff
```

#### 418. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L2738-L13008` → after: `L2387-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2387-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2387-L2388) · [Before (L2738-L13008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L2738-L13008)

```diff
- .WorldSocialTiles .WorldSocialTile .WorldSocialTileText {
-   display: flex;
-   flex-direction: column;
-   gap: .1rem;
-   min-width: 0;
-   overflow-wrap: break-word;
-   width: 100%
- }
- 
- .WorldSocialTiles .WorldSocialTile .WorldSocialTileText .WorldSocialTileTitle {
-   font-weight: 700
- }
- 
- .WorldSocialTiles .WorldSocialTile .WorldSocialTileText .WorldSocialTileDescription {
-   color: #cfcfcf;
-   font-size: .8rem;
- ... (10255 more removed lines; see GitHub link above)
+ .StudioAiAnswerSection-trackNext h3 svg {
+   color: #85baff
```

#### 419. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13011-L13020` → after: `L2391-L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2391-L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2391-L2392) · [Before (L13011-L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13011-L13020)

```diff
- .ReplayViewerActionButton .ButtonBody {
-   align-items: center;
-   display: flex;
-   flex-direction: row;
-   gap: .5rem;
-   justify-content: space-between;
-   overflow: visible;
-   text-overflow: unset;
-   white-space: normal;
-   width: 100%
+ .StudioAiTrackItems>li {
+   margin: .4rem 0 .75rem
```

#### 420. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13023-L13024` → after: `L2395-L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2395-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2395-L2399) · [Before (L13023-L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13023-L13024)

```diff
- .ReplayViewerActionButton .KeyboardButtonRepresentation {
-   font-size: .65rem
+ .StudioAiTrackLine {
+   background-color: rgba(57, 73, 128, .4);
+   border: 1px solid hsla(0, 0%, 95%, .1);
+   margin: .3rem 0;
+   padding: .5rem .75rem
```

#### 421. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13027-L13030` → after: `L2402-L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2402-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2402-L2406) · [Before (L13027-L13030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13027-L13030)

```diff
- .ReplayViewerActionButton span {
-   flex-grow: 1;
-   font-size: .85rem;
-   text-align: center
+ .StudioAiTrackLine pre {
+   margin: .4rem 0 0;
+   overflow-x: auto;
+   white-space: pre-wrap;
+   word-break: break-word
```

#### 422. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13033-L13034` → after: `L2409-L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2409-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2409-L2412) · [Before (L13033-L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13033-L13034)

```diff
- .ReplayViewerMediaButton {
-   padding: .5rem
+ .StudioAiTrackLine pre code {
+   background-color: transparent;
+   font-size: .95em;
+   padding: 0
```

#### 423. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13037` → after: `L2415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2415) · [Before (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13037)

```diff
- .ReplayViewerMediaButton .ButtonBody {
+ .StudioAiTrackLineHeader {
```

#### 424. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13040-L13045` → after: `L2418-L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2418-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2418-L2419) · [Before (L13040-L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13040-L13045)

```diff
-   flex-direction: column;
-   gap: .5rem;
-   justify-content: center;
-   overflow: visible;
-   text-overflow: unset;
-   white-space: normal
+   font-size: .95em;
+   gap: .5rem
```

#### 425. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13048-L13049` → after: `L2422-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2422-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2422-L2424) · [Before (L13048-L13049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13048-L13049)

```diff
- .ReplayViewerMediaButton .KeyboardButtonRepresentation {
-   font-size: .5rem
+ .StudioAiTrackLineHeader>span {
+   min-width: 0;
+   overflow-wrap: anywhere
```

#### 426. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13052-L13053` → after: `L2427-L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2427-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2427-L2439) · [Before (L13052-L13053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13052-L13053)

```diff
- .ReplayViewerMediaButton svg {
-   font-size: 1.75rem
+ .StudioAiTrackLineCopy {
+   align-items: center;
+   background-color: transparent;
+   border: 1px solid hsla(0, 0%, 95%, .1);
+   color: #85baff;
+   cursor: pointer;
+   display: inline-flex;
+   flex-shrink: 0;
+   font: inherit;
+   font-size: .9em;
+   gap: .3rem;
+   margin-left: auto;
+   padding: .1rem .6rem
```

#### 427. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13056-L13059` → after: `L2442-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2442-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2442-L2445) · [Before (L13056-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13056-L13059)

```diff
- .ReplayViewerMediaButton.Compact {
-   font-size: 1.5rem;
-   line-height: .75;
-   padding: .5rem .5rem .75rem
+ .StudioAiTrackLineCopy:focus-visible,
+ .StudioAiTrackLineCopy:hover {
+   background-color: rgba(57, 73, 128, .6);
+   color: #fff
```

#### 428. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13062-L13064` → after: `L2448-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2448-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2448-L2453) · [Before (L13062-L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13062-L13064)

```diff
- .ReplayViewerMediaButton.Compact .ButtonBody {
-   gap: .75rem;
-   overflow-y: hidden
+ .StudioAiUnknownCodeName {
+   cursor: help;
+   -webkit-text-decoration: underline dotted #fcd373;
+   text-decoration: underline dotted #fcd373;
+   text-decoration-thickness: 2px;
+   text-underline-offset: .2em
```

#### 429. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13067-L13069` → after: `L2456-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2456-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2456-L2462) · [Before (L13067-L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13067-L13069)

```diff
- .ReplayViewerMediaButton.Compact .KeyboardButtonRepresentation {
-   font-size: .75rem;
-   line-height: 1.2
+ .StudioAiOverstatement,
+ .StudioAiUncheckedNumber {
+   cursor: help;
+   -webkit-text-decoration: underline dotted #fcd373;
+   text-decoration: underline dotted #fcd373;
+   text-decoration-thickness: 1px;
+   text-underline-offset: .2em
```

#### 430. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13072-L13073` → after: `L2465-L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2465-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2465-L2472) · [Before (L13072-L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13072-L13073)

```diff
- .ReplayViewerCompactButton {
-   font-size: .8rem
+ .StudioAiConstantNote {
+   color: #cfcfcf;
+   cursor: help;
+   font-size: .9em;
+   -webkit-text-decoration: underline dotted #cfcfcf;
+   text-decoration: underline dotted #cfcfcf;
+   text-underline-offset: .2em;
+   white-space: nowrap
```

#### 431. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13076-L13087` → after: `L2475-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2475-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2475-L2477) · [Before (L13076-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13076-L13087)

```diff
- .ReplayViewerPopover {
-   background: rgba(26, 31, 46, .97);
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   color: #f2f2f2;
-   padding: 12px;
-   pointer-events: auto;
-   position: fixed;
-   transform: translate(-50%, -100%);
-   visibility: hidden;
-   z-index: 15
+ .StudioAiAnswerText p.StudioAiNextChangeCodeNote {
+   font-size: .95em;
+   margin: .4rem 0 0
```

#### 432. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13090-L13091` → after: `L2480-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2480-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2480-L2485) · [Before (L13090-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13090-L13091)

```diff
- .ReplayViewerPopover.Positioned {
-   visibility: visible
+ .StudioAiUnknownItem {
+   cursor: help;
+   -webkit-text-decoration: underline dotted #fcd373;
+   text-decoration: underline dotted #fcd373;
+   text-decoration-thickness: 2px;
+   text-underline-offset: .2em
```

#### 433. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13094-L13095` → after: `L2488-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2488-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2488-L2492) · [Before (L13094-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13094-L13095)

```diff
- .ReplayViewerPopover.Below {
-   transform: translate(-50%)
+ .StudioAiAnswerText p.StudioAiLeftOut,
+ .StudioAiAnswerText p.StudioAiNumbersChecked {
+   color: #cfcfcf;
+   font-size: .9rem;
+   margin-top: .8rem
```

#### 434. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13098-L13099` → after: `L2495-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2495-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2495-L2498) · [Before (L13098-L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13098-L13099)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover {
-   width: min(360px, 100vw - 24px)
+ .StudioAiAnswerText p.StudioAiNumbersChecked {
+   align-items: center;
+   display: flex;
+   gap: .4rem
```

#### 435. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13102-L13107` → after: `L2501-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2501-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2501-L2504) · [Before (L13102-L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13102-L13107)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverHeader {
-   align-items: baseline;
-   display: flex;
-   gap: 12px;
-   justify-content: space-between;
-   margin-bottom: 10px
+ .StudioAiNextChange .StudioAiSetupLines {
+   background-color: #303a59;
+   border-left: 3px solid #1dd06d;
+   margin: .5rem 0
```

#### 436. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13110-L13113` → after: `L2507-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2507-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2507-L2508) · [Before (L13110-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13110-L13113)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTitle {
-   color: #fcd373;
-   font-size: 14px;
-   font-weight: 700
+ .StudioAiNextChange .StudioAiSetupLines .StudioAiTrackLineHeader {
+   color: #cfcfcf
```

#### 437. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13116-L13118` → after: `L2511-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2511-L2512) · [Before (L13116-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13116-L13118)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTick {
-   color: #a4a4a4;
-   font-size: 12px
+ .StudioAiNextChange .StudioAiSetupLines pre+.StudioAiTrackLineHeader {
+   margin-top: .5rem
```

#### 438. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13121-L13125` → after: `L2515-L2519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2515-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2515-L2519) · [Before (L13121-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13121-L13125)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 {
-   display: flex;
-   flex-direction: column;
-   gap: 6px;
-   margin-bottom: 10px
+ .StudioAiCodeInPlace {
+   border-top: 1px dashed hsla(0, 0%, 95%, .1);
+   font-size: .95em;
+   margin: .4rem 0 0;
+   padding-top: .35rem
```

#### 439. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13128-L13133` → after: `L2522-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2522-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2522-L2524) · [Before (L13128-L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13128-L13133)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Label {
-   color: #a4a4a4;
-   font-size: 11px;
-   font-weight: 700;
-   letter-spacing: .05em;
-   text-transform: uppercase
+ .StudioAiCodeInPlace summary {
+   color: #cfcfcf;
+   cursor: pointer
```

#### 440. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13136-L13139` → after: `L2527-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2527-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2527-L2529) · [Before (L13136-L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13136-L13139)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs {
-   display: flex;
-   flex-direction: column;
-   gap: 6px
+ .StudioAiCodeInPlace pre {
+   background-color: #1a1f2e;
+   padding: .3rem 0
```

#### 441. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13142-L13148` → after: `L2532-L2533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2532-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2532-L2533) · [Before (L13142-L13148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13142-L13148)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis {
-   align-items: center;
-   color: #838383;
-   display: flex;
-   flex-direction: row;
-   font-size: 11px;
-   gap: 8px
+ .StudioAiCodeInPlaceLine {
+   display: flex
```

#### 442. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13151` → after: `L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2536) · [Before (L13151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13151)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis>span {
+ .StudioAiCodeInPlaceGutter {
```

#### 443. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13153-L13154` → after: `L2538-L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2538-L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2538-L2542) · [Before (L13153-L13154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13153-L13154)

```diff
-   flex: 0 0 14px;
-   font-weight: 700
+   flex: 0 0 3.2em;
+   padding-right: .6em;
+   text-align: right;
+   -webkit-user-select: none;
+   user-select: none
```

#### 444. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13157-L13160` → after: `L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2545) · [Before (L13157-L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13157-L13160)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input {
-   background: rgba(38, 52, 93, .85);
-   border: 1px solid #3c4b68;
-   color: #f2f2f2;
+ .StudioAiCodeInPlaceText {
```

#### 445. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13165` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2548) · [Before (L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13165)

```diff
-   padding: 0 8px
+   white-space: pre-wrap
```

#### 446. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13168-L13170` → after: `L2551-L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2551-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2551-L2553) · [Before (L13168-L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13168-L13170)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input:focus {
-   border-color: #fcd373;
-   outline: none
+ .StudioAiCodeInPlaceAdded {
+   background-color: rgba(29, 208, 109, .12);
+   color: #1dd06d
```

#### 447. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13173-L13177` → after: `L2556-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2556-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2556-L2557) · [Before (L13173-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13173-L13177)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing {
-   display: flex;
-   flex-direction: column;
-   gap: 8px;
-   margin-bottom: 10px
+ .StudioAiCodeInPlaceAdded .StudioAiCodeInPlaceGutter {
+   color: #1dd06d
```

#### 448. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13180` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2560) · [Before (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13180)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingLabel {
+ .StudioAiCodeInPlaceMore {
```

#### 449. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13182-L13185` → after: `L2562-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2562-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2562-L2564) · [Before (L13182-L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13182-L13185)

```diff
-   font-size: 11px;
-   font-weight: 700;
-   letter-spacing: .05em;
-   text-transform: uppercase
+   font-style: italic;
+   -webkit-user-select: none;
+   user-select: none
```

#### 450. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13188-L13191` → after: `L2567-L2592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2567-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2567-L2592) · [Before (L13188-L13191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13188-L13191)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
-   display: flex;
-   flex-wrap: wrap;
-   gap: 4px
+ .StudioAiCodeInPlaceRemoved {
+   background-color: hsla(5, 100%, 75%, .1);
+   color: #ff8a80
+ }
+ 
+ .StudioAiCodeInPlaceRemoved .StudioAiCodeInPlaceText {
+   text-decoration: line-through
+ }
+ 
+ .StudioAiAlreadyGiven,
+ .StudioAiMissingCommand,
+ .StudioAiSetupInline {
+   color: #fcd373;
+   font-size: .9em;
+   overflow-wrap: anywhere
+ }
+ ... (10 more added lines; see GitHub link above)
```

#### 451. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13194-L13196` → after: `L2595-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2595-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2595-L2600) · [Before (L13194-L13196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13194-L13196)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
-   background: rgba(38, 52, 93, .85);
-   border: 1px solid #3c4b68;
+ .StudioAiKidMore {
+   margin: .75rem 0 .4rem
+ }
+ 
+ .StudioAiKidMore>summary {
+   align-items: center;
```

#### 452. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13199-L13201` → after: `L2603-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2603-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2603-L2606) · [Before (L13199-L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13199-L13201)

```diff
-   font-size: 11px;
-   height: 26px;
-   padding: 0 8px
+   display: inline-flex;
+   font-weight: 700;
+   gap: .5rem;
+   list-style: none
```

#### 453. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13204-L13208` → after: `L2609-L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2609-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2609-L2610) · [Before (L13204-L13208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13204-L13208)

```diff
- @media(hover:hover) {
-   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
-     border-color: #fcd373;
-     color: #f2f2f2
-   }
+ .StudioAiKidMore>summary::-webkit-details-marker {
+   display: none
```

#### 454. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13211-L13213` → after: `L2613-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2613-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2613-L2614) · [Before (L13211-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13211-L13213)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
-   border-color: #fcd373;
-   color: #f2f2f2
+ .StudioAiKidMore>summary svg {
+   transition: transform .15s
```

#### 455. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13216-L13220` → after: `L2617-L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2617-L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2617-L2618) · [Before (L13216-L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13216-L13220)

```diff
- @media(hover:none) {
-   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:active {
-     border-color: #fcd373;
-     color: #f2f2f2
-   }
+ .StudioAiKidMore[open]>summary svg {
+   transform: rotate(90deg)
```

#### 456. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13223-L13226` → after: `L2621-L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2621-L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2621-L2637) · [Before (L13223-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13223-L13226)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.Active {
-   background: rgba(255, 185, 20, .15);
-   border-color: #ffb914;
-   color: #fcd373
+ .StudioAiBumpNote {
+   color: #cfcfcf;
+   cursor: help;
+   font-size: .9em;
+   -webkit-text-decoration: underline dotted #cfcfcf;
+   text-decoration: underline dotted #cfcfcf;
+   text-underline-offset: .2em
+ }
+ 
+ .StudioTextLoading {
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+ ... (1 more added lines; see GitHub link above)
```

#### 457. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13229` → after: `L2640-L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2640-L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2640-L2641) · [Before (L13229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13229)

```diff
- .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverActions {
+ .StudioTextLoading .StudioTextLoadingHeader {
+   align-items: center;
```

#### 458. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13232-L13233` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2644) · [Before (L13232-L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13232-L13233)

```diff
-   gap: 6px;
-   justify-content: flex-end
+   gap: .75rem
```

#### 459. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13236-L13237` → after: `L2647-L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2647-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2647-L2651) · [Before (L13236-L13237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13236-L13237)

```diff
- .ReplayViewerPopover.ReplayTimelineSelectionPopover {
-   padding: 8px
+ .StudioTextLoading .StudioTextLoadingTitle {
+   color: #f2f2f2;
+   font-size: 1.4rem;
+   font-weight: 800;
+   margin: 0
```

#### 460. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13240` → after: `L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2654) · [Before (L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13240)

```diff
- .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions {
+ .StudioTextLoading .StudioTextLoadingActions {
```

#### 461. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13243-L13244` → after: `L2657-L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2657-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2657-L2661) · [Before (L13243-L13244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13243-L13244)

```diff
-   flex-wrap: wrap;
-   gap: 6px
+   font-size: .8rem;
+   gap: .5rem;
+   margin-left: auto;
+   max-width: 100%;
+   min-width: 0
```

#### 462. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13247-L13248` → after: `L2664-L2670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2664-L2670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2664-L2670) · [Before (L13247-L13248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13247-L13248)

```diff
- .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions .ReplayViewerActionButton.Quiet {
-   opacity: .75
+ .StudioTextLoading .StudioTextLoadingStatus {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   font-size: 1.1rem;
+   gap: .75rem;
+   min-height: 3.3rem
```

#### 463. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13251-L13252` → after: `L2673-L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2673-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2673-L2681) · [Before (L13251-L13252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13251-L13252)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover {
-   width: min(360px, 100vw - 24px)
+ .StudioTextLoading .StudioTextLoadingSpinner {
+   animation: StudioTextLoadingSpin .9s linear infinite;
+   border: .25rem solid hsla(0, 0%, 95%, .2);
+   border-radius: 50%;
+   border-top-color: #ffb914;
+   box-sizing: border-box;
+   flex-shrink: 0;
+   height: 1.5rem;
+   width: 1.5rem
```

#### 464. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13255-L13256` → after: `L2684-L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2684-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2684-L2687) · [Before (L13255-L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13255-L13256)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverHeader {
-   margin-bottom: 10px
+ .StudioTextLoading .StudioTextLoadingNotice {
+   align-self: flex-start;
+   display: flex;
+   font-size: 1rem
```

#### 465. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13259-L13262` → after: `L2690-L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2690-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2690-L2691) · [Before (L13259-L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13259-L13262)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverTitle {
-   color: #fcd373;
-   font-size: 14px;
-   font-weight: 700
+ .StudioTextLoading .StudioTextLoadingText .StudioAiAnswerText>:first-child {
+   margin-top: 0
```

#### 466. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13265-L13268` → after: `L2694-L2695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2694-L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2694-L2695) · [Before (L13265-L13268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13265-L13268)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks {
-   display: flex;
-   flex-direction: column;
-   gap: 8px
+ .StudioTextLoading .StudioTextLoadingText .StudioAiAnswerText>:last-child {
+   margin-bottom: 0
```

#### 467. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13271-L13277` → after: `L2698-L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2698-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2698-L2701) · [Before (L13271-L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13271-L13277)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
-   align-items: flex-start;
-   color: #f2f2f2;
-   cursor: pointer;
-   display: flex;
-   font-size: 13px;
-   gap: 8px
+ .StudioTextLoading .StudioTextLoadingTextCollapsed {
+   max-height: 3.3rem;
+   overflow: hidden;
+   overflow: clip
```

#### 468. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13280-L13282` → after: `L2704-L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2704-L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2704-L2705) · [Before (L13280-L13282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13280-L13282)

```diff
- .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck input {
-   accent-color: #ffb914;
-   margin-top: 2px
+ .StudioTextLoading .StudioTextLoadingTextCollapsed:has(>.StudioAiAnswerText>h3:first-child) {
+   max-height: 5.8rem
```

#### 469. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13285-L13289` → after: `L2708-L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2708-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2708-L2709) · [Before (L13285-L13289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13285-L13289)

```diff
- .CubicBezierEasingEditor {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   gap: 8px
+ .StudioTextLoading .StudioTextLoadingTextCollapsed:has(>.StudioAiAnswerText>h4:first-child) {
+   max-height: 5.5rem
```

#### 470. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13292-L13298` → after: `L2712-L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2712-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2712-L2714) · [Before (L13292-L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13292-L13298)

```diff
- .CubicBezierEasingEditor .CubicBezierEasingEditorCanvas {
-   border: 1px solid #3c4b68;
-   cursor: crosshair;
-   display: block;
-   touch-action: none;
-   -webkit-user-select: none;
-   user-select: none
+ .StudioTextLoading .StudioTextLoadingTextCollapsed .StudioAiDataFacts,
+ .StudioTextLoading .StudioTextLoadingTextCollapsed .StudioAiKidGoingWell {
+   display: none
```

#### 471. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13301-L13306` → after: `L2717-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2717-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2717-L2718) · [Before (L13301-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13301-L13306)

```diff
- .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
-   color: #a4a4a4;
-   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
-   font-size: 11px;
-   text-align: center;
-   word-break: break-all
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody {
+   max-height: none
```

#### 472. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13309-L13315` → after: `L2721-L2724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2721-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2721-L2724) · [Before (L13309-L13315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13309-L13315)

```diff
- .ReplayTimelineMoments {
-   --replay-moment-size: 14px;
-   --replay-moment-spacing: var(--replay-moment-size);
-   --replay-moment-bottom: 1px;
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody .StudioAiAnswerSummary>:not(:first-child),
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody .StudioAiAnswerSummary~.StudioAiAnswerBody,
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody .StudioAiNextChangePeek~.StudioAiAnswerBody {
+   display: none
```

#### 473. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13318-L13347` → after: `L2727-L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2727-L2728) · [Before (L13318-L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13318-L13347)

```diff
- .ReplayTimelineMoment {
-   align-items: center;
-   border: 1px solid #22283b;
-   bottom: var(--replay-moment-bottom);
-   cursor: pointer;
-   display: flex;
-   font-size: 8px;
-   font-weight: 700;
-   height: var(--replay-moment-size);
-   justify-content: center;
-   line-height: 1;
-   padding: 0;
-   pointer-events: auto;
-   position: absolute;
-   touch-action: none;
-   transform: translateX(-50%);
- ... (14 more removed lines; see GitHub link above)
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody .StudioAiNextChangePeek {
+   display: flex
```

#### 474. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13350-L13352` → after: `L2731-L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2731-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2731-L2735) · [Before (L13350-L13352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13350-L13352)

```diff
- .ReplayTimelineMoment[data-tone=good] {
-   background: #1dd06d;
-   color: #22283b
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody .StudioAiAnswerSummary>:first-child {
+   -webkit-box-orient: vertical;
+   -webkit-line-clamp: 2;
+   display: -webkit-box;
+   overflow: hidden
```

#### 475. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13355-L13357` → after: `L2738-L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2738-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2738-L2739) · [Before (L13355-L13357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13355-L13357)

```diff
- .ReplayTimelineMoment[data-tone=bad] {
-   background: #e34f4f;
-   color: #fff
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody .StudioAiJourneyStrip {
+   margin-bottom: 0
```

#### 476. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13360-L13362` → after: `L2742-L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2742-L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2742-L2746) · [Before (L13360-L13362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13360-L13362)

```diff
- .ReplayTimelineMoment[data-tone=neutral] {
-   background: #cfcfcf;
-   color: #22283b
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody .StudioAiJourneyStrip:first-child+.StudioAiAnswerBody {
+   -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 1.65rem), transparent);
+   mask-image: linear-gradient(180deg, #000 calc(100% - 1.65rem), transparent);
+   max-height: 3.3rem;
+   overflow: hidden
```

#### 477. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13365-L13368` → after: `L2749-L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2749-L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2749-L2783) · [Before (L13365-L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13365-L13368)

```diff
- @media(hover:hover) {
-   .ReplayTimelineMoment:hover {
-     outline: 2px solid #f2f2f2;
-     z-index: 6
+ .StudioTextLoading .StudioTextLoadingTextCollapsed.StudioTextLoadingText.StudioTextLoadingTextHiddenBody .StudioAiJourneyStrip:first-child+.StudioAiAnswerBody>:first-child {
+   margin-top: 0
+ }
+ 
+ .StudioTextLoading .StudioTextLoadingTextFaded {
+   -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 1.65rem), transparent);
+   mask-image: linear-gradient(180deg, #000 calc(100% - 1.65rem), transparent)
+ }
+ 
+ .StudioTextLoading .StudioTextLoadingNote {
+   color: #cfcfcf;
+   font-size: 1rem
+ }
+ 
+ .StudioTextLoading .StudioTextLoadingToggle {
+   align-items: center;
+ ... (19 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13372-L13374` → after: `L2787-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2787-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2787-L2793) · [Before (L13372-L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13372-L13374)

```diff
- .ReplayTimelineMoment:focus-visible {
-   outline: 2px solid #f2f2f2;
-   z-index: 6
+ .StudioComparisonBar {
+   align-items: center;
+   background-color: hsla(0, 0%, 64%, .15);
+   display: flex;
+   flex-wrap: wrap;
+   gap: .5rem;
+   padding: 1rem
```

#### 479. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13377-L13378` → after: `L2796-L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2796-L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2796-L2798) · [Before (L13377-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13377-L13378)

```diff
- .ReplayMomentTooltip {
-   text-align: left
+ .StudioComparisonBar .StudioComparisonBarLabel {
+   color: #cfcfcf;
+   font-size: .8rem
```

#### 480. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13381-L13384` → after: `L2801-L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2801-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2801-L2804) · [Before (L13381-L13384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13381-L13384)

```diff
- .ReplayMomentTooltip .ReplayMomentTooltipTime {
-   font-feature-settings: "tnum";
-   color: #a4a4a4;
-   font-variant-numeric: tabular-nums
+ .StudioComparisonBar .StudioComparisonBarUnavailable {
+   color: #cfcfcf;
+   font-size: .8rem;
+   font-style: italic
```

#### 481. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13387-L13388` → after: `L2807-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2807-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2807-L2808) · [Before (L13387-L13388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13387-L13388)

```diff
- .SegmentedToggle.ReplayMomentScope {
-   margin-right: auto
+ .StudioComparisonPicker {
+   position: relative
```

#### 482. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13391` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2811) · [Before (L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13391)

```diff
- .SegmentedToggle.ReplayMomentScope .ReplayMomentScopeName {
+ .StudioComparisonPicker .StudioComparisonPickerAnchor .StudioComparisonPickerValue {
```

#### 483. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13393` → after: `L2813-L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2813-L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2813-L2815) · [Before (L13393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13393)

```diff
-   max-width: 10rem;
+   line-height: 1.3;
+   margin-right: .4rem;
+   max-width: 12rem;
```

#### 484. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13400-L13412` → after: `L2822-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2822-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2822-L2836) · [Before (L13400-L13412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13400-L13412)

```diff
- @media not all and (pointer:coarse) {
-   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
-     font-size: .75rem;
-     min-width: 0;
-     padding: .125rem .5rem
-   }
- }
- 
- @media(max-height:720px), (max-width:1100px) {
-   .ReplayTimelineMoments {
-     --replay-moment-size: 12px;
-     --replay-moment-bottom: 0px
-   }
+ .StudioComparisonPicker .StudioComparisonPickerPanel {
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   left: 0;
+   max-width: calc(100vw - 2rem);
+   padding: .5rem;
+   position: absolute;
+   top: calc(100% + .4rem);
+   width: 18rem;
+   z-index: 21
+ }
```

#### 485. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13414-L13416` → after: `L2838-L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2838-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2838-L2844) · [Before (L13414-L13416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13414-L13416)

```diff
-   .ReplayTimelineMoment {
-     font-size: 7px
-   }
+ .StudioComparisonPicker .StudioComparisonPickerPanel .StudioComparisonPickerSearch {
+   align-items: center;
+   color: #cfcfcf;
+   display: flex;
+   gap: .4rem;
+   padding: 0 .3rem
+ }
```

#### 486. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13418-L13422` → after: `L2846-L2849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2846-L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2846-L2849) · [Before (L13418-L13422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13418-L13422)

```diff
-   @media not all and (pointer:coarse) {
-     .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
-       font-size: .65rem
-     }
-   }
+ .StudioComparisonPicker .StudioComparisonPickerPanel .StudioComparisonPickerSearch .TextInput {
+   box-shadow: none;
+   flex: 1 1;
+   min-width: 0
```

#### 487. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13425-L13428` → after: `L2852-L2856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2852-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2852-L2856) · [Before (L13425-L13428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13425-L13428)

```diff
- @media(pointer:coarse) {
-   .ReplayTimelineMoments {
-     --replay-moment-spacing: 44px
-   }
+ .StudioComparisonPicker .StudioComparisonPickerPanel .StudioComparisonPickerResults {
+   display: flex;
+   flex-direction: column;
+   max-height: 17rem;
+   overflow-y: auto
```

#### 488. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13431-L13432` → after: `L2859-L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2859-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2859-L2864) · [Before (L13431-L13432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13431-L13432)

```diff
- .ReplayFreecamTouchControls {
-   z-index: 1
+ .StudioComparisonPicker .StudioComparisonPickerPanel .StudioComparisonPickerMessage {
+   align-items: center;
+   display: flex;
+   justify-content: center;
+   min-height: 4rem;
+   text-align: center
```

#### 489. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13435-L13439` → after: `L2867-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2867-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2867-L2872) · [Before (L13435-L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13435-L13439)

```diff
- .ReplayFreecamTouchControls,
- .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap {
-   inset: 0;
-   pointer-events: none;
-   position: absolute
+ .StudioComparisonPicker .StudioComparisonPickerOption {
+   align-items: center;
+   cursor: pointer;
+   display: flex;
+   gap: .5rem;
+   padding: .4rem
```

#### 490. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13442-L13443` → after: `L2875-L2878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2875-L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2875-L2878) · [Before (L13442-L13443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13442-L13443)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
-   pointer-events: auto
+ @media(hover:hover) {
+   .StudioComparisonPicker .StudioComparisonPickerOption:hover {
+     background-color: rgba(57, 73, 128, .6)
+   }
```

#### 491. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13446-L13447` → after: `L2881-L2882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2881-L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2881-L2882) · [Before (L13446-L13447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13446-L13447)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-   --touch-unit: 1rem
+ .StudioComparisonPicker .StudioComparisonPickerOption.pad-focused {
+   background-color: rgba(57, 73, 128, .6)
```

#### 492. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13450-L13452` → after: `L2885-L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2885-L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2885-L2887) · [Before (L13450-L13452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13450-L13452)

```diff
- @supports(width:1cqw) {
-   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
+ @media(hover:none) {
+   .StudioComparisonPicker .StudioComparisonPickerOption:active {
+     background-color: rgba(57, 73, 128, .6)
```

#### 493. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13456-L13464` → after: `L2891-L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2891-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2891-L2893) · [Before (L13456-L13464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13456-L13464)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
-   bottom: 50vh;
-   display: flex;
-   flex-direction: column;
-   gap: calc(var(--touch-unit)*.75);
-   pointer-events: none;
-   position: absolute;
-   right: calc(var(--touch-unit)*1.25);
-   transform: translateY(50%)
+ .StudioComparisonPicker .StudioComparisonPickerOption.StudioComparisonPickerOptionSelected {
+   background-color: #394980;
+   color: #ffb914
```

#### 494. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13467` → after: `L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2896) · [Before (L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13467)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+ .StudioComparisonPicker .StudioComparisonPickerOption .StudioComparisonPickerOptionIcon {
```

#### 495. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13469-L13470` → after: `L2898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2898) · [Before (L13469-L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13469-L13470)

```diff
-   background-color: rgba(34, 40, 59, .6);
-   border: none;
+   color: #ffb914;
```

#### 496. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13472` → after: `L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2900) · [Before (L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13472)

```diff
-   height: calc(var(--touch-unit)*3.5);
+   flex-shrink: 0;
```

#### 497. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13474-L13481` → after: `L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2902) · [Before (L13474-L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13474-L13481)

```diff
-   padding: 0;
-   pointer-events: auto;
-   position: relative;
-   text-shadow: -1px -1px 0 #000, -1px 0 0 #000, -1px 1px 0 #000, 0 -1px 0 #000, 0 0 0 #000, 0 1px 0 #000, 1px -1px 0 #000, 1px 0 0 #000, 1px 1px 0 #000;
-   touch-action: none;
-   -webkit-user-select: none;
-   user-select: none;
-   width: calc(var(--touch-unit)*3.5)
+   width: 2.5rem
```

#### 498. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13484-L13486` → after: `L2905-L2910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2905-L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2905-L2910) · [Before (L13484-L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13484-L13486)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa,
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa {
-   paint-order: stroke fill
+ .StudioComparisonPicker .StudioComparisonPickerOption .StudioComparisonPickerOptionThumbnail {
+   flex-shrink: 0;
+   height: 1.6rem;
+   overflow: hidden;
+   position: relative;
+   width: 2.5rem
```

#### 499. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13489-L13494` → after: `L2913-L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2913-L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2913-L2914) · [Before (L13489-L13494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13489-L13494)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa path:only-of-type {
-   stroke: #000;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
+ .StudioComparisonPicker .StudioComparisonPickerOption .StudioComparisonPickerOptionThumbnail .SchematicImageContainer {
+   font-size: 1.2rem
```

#### 500. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13497-L13502` → after: `L2917-L2920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2917-L2920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2917-L2920) · [Before (L13497-L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13497-L13502)

```diff
- @media(pointer:coarse) {
-   .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioComparisonPicker .StudioComparisonPickerOption .StudioComparisonPickerOptionThumbnail .StudioTableThumbnailImage {
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 501. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13505-L13506` → after: `L2923-L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2923-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2923-L2928) · [Before (L13505-L13506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13505-L13506)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:active {
-   background-color: rgba(34, 40, 59, .85)
+ .StudioComparisonPicker .StudioComparisonPickerOption .StudioComparisonPickerOptionName {
+   font-size: .9rem;
+   line-height: 1.3;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 502. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13509-L13510` → after: `L2931-L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2931-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2931-L2936) · [Before (L13509-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13509-L13510)

```diff
- .TouchKeysRound .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
-   border-radius: 50%
+ .StudioTable {
+   background-color: #3c4b68;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-sizing: border-box;
+   text-align: left
```

#### 503. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13513-L13516` → after: `L2939-L2940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2939-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2939-L2940) · [Before (L13513-L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13513-L13516)

```diff
- .ReplayFreecamTouchControls .ReplayFreecamVerticalIcon {
-   color: #fff;
-   font-size: calc(var(--touch-unit)*2);
-   pointer-events: none
+ .StudioTable thead {
+   background-color: #394980
```

#### 504. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13519-L13529` → after: `L2943-L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2943-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2943-L2948) · [Before (L13519-L13529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13519-L13529)

```diff
- .RecordingIndicator {
-   align-items: center;
-   background: #e34f4f;
-   color: #f2f2f2;
-   display: flex;
-   font-size: 1.5rem;
-   font-weight: 700;
-   gap: .4rem;
-   margin-right: -1rem;
-   margin-top: 1rem;
-   padding: .25rem .6rem
+ .StudioTable thead th {
+   color: #a4a4a4;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .75rem 1rem;
+   text-transform: uppercase
```

#### 505. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13532-L13536` → after: `L2951-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2951-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2951-L2953) · [Before (L13532-L13536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13532-L13536)

```diff
- .RecordingIndicator .RecordingIndicatorDot {
-   animation: RecordingIndicatorPulse 1.5s ease-in-out infinite;
-   background: #fff;
-   height: .6rem;
-   width: .6rem
+ .StudioTable tbody tr {
+   border-top: 1px solid hsla(0, 0%, 95%, .1);
+   cursor: pointer
```

#### 506. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13539-L13541` → after: `L2956-L2959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2956-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2956-L2959) · [Before (L13539-L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13539-L13541)

```diff
- .RecordingIndicator .RecordingIndicatorLabel {
-   color: #fff;
-   letter-spacing: .05em
+ @media(hover:hover) {
+   .StudioTable tbody tr:hover {
+     background-color: #394980
+   }
```

#### 507. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13544-L13545` → after: `L2962-L2963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2962-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2962-L2963) · [Before (L13544-L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13544-L13545)

```diff
- .RecordingIndicator.RecordingIndicatorClipping .RecordingIndicatorDot {
-   animation: none
+ .StudioTable tbody tr.pad-focused {
+   background-color: #394980
```

#### 508. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13548-L13556` → after: `L2966-L2968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2966-L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2966-L2968) · [Before (L13548-L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13548-L13556)

```diff
- @keyframes RecordingIndicatorPulse {
- 
-   0%,
-   to {
-     opacity: 1
-   }
- 
-   50% {
-     opacity: .3
+ @media(hover:none) {
+   .StudioTable tbody tr:active {
+     background-color: #394980
```

#### 509. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13560-L13565` → after: `L2972-L2973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2972-L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2972-L2973) · [Before (L13560-L13565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13560-L13565)

```diff
- .SpectatorViewCatcher {
-   inset: 0;
-   pointer-events: auto;
-   position: absolute;
-   touch-action: none;
-   z-index: 0
+ .StudioTable tbody tr td {
+   padding: .6rem 1rem
```

#### 510. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13568` → after: `L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2976) · [Before (L13568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13568)

```diff
- .SpectatorBannerLayer {
+ .StudioTable .StudioTableGameCell {
```

#### 511. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13571-L13575` → after: `L2979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2979) · [Before (L13571-L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13571-L13575)

```diff
-   flex-direction: column;
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   z-index: 6
+   gap: .75rem
```

#### 512. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13578-L13581` → after: `L2982-L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2982-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2982-L2988) · [Before (L13578-L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13578-L13581)

```diff
- .SpectatorRibbon {
-   background: linear-gradient(90deg, transparent, rgba(26, 31, 46, .6) 15%, rgba(26, 31, 46, .6) 85%, transparent);
-   margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
-   padding: .4rem 2.5rem
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail {
+   aspect-ratio: 3/2;
+   border-radius: 0;
+   flex-shrink: 0;
+   height: 3rem;
+   overflow: hidden;
+   position: relative
```

#### 513. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13584-L13591` → after: `L2991-L2994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2991-L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2991-L2994) · [Before (L13584-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13584-L13591)

```diff
- .SpectatorRibbon .SpectatorRibbonTitle {
-   align-items: center;
-   color: #ffb914;
-   display: flex;
-   font-size: 1.9rem;
-   gap: .5rem;
-   letter-spacing: .08em;
-   text-transform: uppercase
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
+   height: 100%;
+   object-fit: cover;
+   width: 100%
```

#### 514. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13594-L13602` → after: `L2997-L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR2997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L2997-L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L2997-L2998) · [Before (L13594-L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13594-L13602)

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
+ .StudioTable .StudioTableGameCell .StudioTableGameName {
+   font-weight: 800
```

#### 515. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13605` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3001) · [Before (L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13605)

```diff
- .SpectatorControlsBar {
+ .StudioGameBoost {
```

#### 516. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13610-L13612` → after: `L3009-L3012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3009-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3009-L3012) · [Before (L13610-L13612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13610-L13612)

```diff
-   gap: max(12px, .75rem);
-   justify-content: center;
-   pointer-events: auto
+   gap: 1rem;
+   justify-content: space-between;
+   margin-bottom: 1rem;
+   padding: .75rem 1rem
```

#### 517. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13615-L13616` → after: `L3015-L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3015-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3015-L3016) · [Before (L13615-L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13615-L13616)

```diff
- .SpectatorControlsBar .SpectatorButton {
-   font-size: max(13px, .95rem)
+ .StudioGameBoost.StudioGameBoostActive {
+   border-color: #ffb914
```

#### 518. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13619-L13624` → after: `L3019-L3025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3019-L3025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3019-L3025) · [Before (L13619-L13624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13619-L13624)

```diff
- @media(pointer:coarse) {
-   .SpectatorControlsBar .SpectatorButton:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(max(12px, .75rem)/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .StudioGameBoost .StudioGameBoostInfo {
+   display: flex;
+   flex: 1 1 auto;
+   flex-direction: column;
+   gap: .15rem;
+   min-width: 12rem
+ }
```

#### 519. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13626-L13628` → after: `L3027-L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3027-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3027-L3032) · [Before (L13626-L13628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13626-L13628)

```diff
-   .SpectatorControlsBar .SpectatorButton {
-     overflow: visible
-   }
+ .StudioGameBoost .StudioGameBoostInfo .StudioGameBoostTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1.1rem;
+   font-weight: 800;
+   gap: .4rem
```

#### 520. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13631-L13632` → after: `L3035-L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3035-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3035-L3041) · [Before (L13631-L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13631-L13632)

```diff
- .SpectatorControlsBar .SpectatorButton .ButtonBody {
-   overflow: hidden
+ .StudioGameBoost .StudioGameBoostInfo .StudioGameBoostTitle .svg-inline--fa {
+   color: #ffb914
+ }
+ 
+ .StudioGameBoost .StudioGameBoostInfo .StudioGameBoostDetail {
+   color: #cfcfcf;
+   font-size: .9rem
```

#### 521. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13635` → after: `L3044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3044) · [Before (L13635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13635)

```diff
- .SpectatorControlsBar .SpectatorButtonInner {
+ .StudioGameBoost .StudioGameBoostStat {
```

#### 522. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13638-L13641` → after: `L3048-L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3048-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3048-L3050) · [Before (L13638-L13641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13638-L13641)

```diff
-   gap: .4rem;
-   justify-content: center;
-   min-height: max(34px, 2.2rem);
-   white-space: nowrap
+   flex-direction: column;
+   gap: .1rem;
+   padding: .35rem .9rem
```

#### 523. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13644-L13646` → after: `L3053-L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3053-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3053-L3058) · [Before (L13644-L13646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13644-L13646)

```diff
- .SpectatorControlsBar .SpectatorButtonKey {
-   font-size: .75rem;
-   margin-bottom: 0
+ .StudioGameBoost .StudioGameBoostStat .StudioGameBoostStatValue {
+   color: #ffb914;
+   font-size: 1.4rem;
+   font-weight: 800;
+   line-height: 1;
+   white-space: nowrap
```

#### 524. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13649-L13650` → after: `L3061-L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3061-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3061-L3065) · [Before (L13649-L13650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13649-L13650)

```diff
- .SpectatorControlsBar .SpectatorIconButton .ButtonBody {
-   padding: 0
+ .StudioGameBoost .StudioGameBoostStat .StudioGameBoostStatLabel {
+   color: #cfcfcf;
+   font-size: .7rem;
+   letter-spacing: .03em;
+   text-transform: uppercase
```

#### 525. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13653-L13655` → after: `L3068-L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3068-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3068-L3074) · [Before (L13653-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13653-L13655)

```diff
- .SpectatorControlsBar .SpectatorIconButton .SpectatorButtonInner {
-   min-height: max(30px, 1.9rem);
-   width: max(30px, 1.9rem)
+ .StudioGameBoost .StudioGameBoostSkeletonBar {
+   animation: StudioGameBoostSkeletonPulse 1.2s ease-in-out infinite;
+   background-color: #cfcfcf;
+   display: inline-block;
+   height: 1em;
+   line-height: 1;
+   width: 2.4rem
```

#### 526. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13658-L13659` → after: `L3077-L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3077-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3077-L3081) · [Before (L13658-L13659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13658-L13659)

```diff
- .SpectatorControlsBar .SpectatorPlayAgain {
-   font-size: max(15px, 1.15rem)
+ .StudioGameBoostApprovalTooltip {
+   display: flex;
+   flex-direction: column;
+   gap: .25rem;
+   max-width: 20rem
```

#### 527. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13662-L13663` → after: `L3084-L3093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3084-L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3084-L3093) · [Before (L13662-L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13662-L13663)

```diff
- .SpectatorControlsBar .SpectatorPlayAgain .SpectatorButtonInner {
-   min-height: max(40px, 2.6rem)
+ @keyframes StudioGameBoostSkeletonPulse {
+ 
+   0%,
+   to {
+     opacity: .2
+   }
+ 
+   50% {
+     opacity: .45
+   }
```

#### 528. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13765-L13770` → after: `L3195-L3202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3195-L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3195-L3202) · [Before (L13765-L13770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13765-L13770)

```diff
- .LobbyLeaderboardContainer {
-   box-sizing: border-box;
-   flex: 1 0 1rem;
-   overflow: auto;
-   padding-top: 1.5rem;
-   width: 100%
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem;
+   max-width: 100%;
+   min-height: 12rem;
+   width: 30rem
```

#### 529. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13773-L13776` → after: `L3205-L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3205-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3205-L3210) · [Before (L13773-L13776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13773-L13776)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard::-webkit-scrollbar,
- .LobbyLeaderboardContainer::-webkit-scrollbar {
-   height: 1.5vmin;
-   max-height: 12px
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupTitle {
+   font-size: 1.75rem;
+   margin: 0;
+   overflow-wrap: anywhere;
+   padding-inline: 5rem;
+   text-align: center
```

#### 530. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13779` → after: `L3213-L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3213-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3213-L3214) · [Before (L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13779)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupLoader {
+   align-items: center;
```

#### 531. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13781-L13782` → after: `L3216-L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3216-L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3216-L3217) · [Before (L13781-L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13781-L13782)

```diff
-   font-size: 1.25rem;
-   width: 100%
+   justify-content: center;
+   min-height: 8rem
```

#### 532. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13785-L13786` → after: `L3220-L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3220-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3220-L3224) · [Before (L13785-L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13785-L13786)

```diff
- .LobbyManage .LobbyLeaderboardContainer .LobbyLeaderboard {
-   overflow-x: auto
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupError {
+   color: #ff8a80;
+   font-weight: 700;
+   padding: 1rem;
+   text-align: center
```

#### 533. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13789-L13792` → after: `L3227-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3227-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3227-L3231) · [Before (L13789-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13789-L13792)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table {
-   flex: none;
-   min-width: 100%;
-   width: max-content
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupActions {
+   display: flex;
+   gap: 1rem;
+   justify-content: center;
+   margin-top: .5rem
```

#### 534. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13795-L13797` → after: `L3234-L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3234-L3235) · [Before (L13795-L13797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13795-L13797)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table thead th {
-   font-size: 1.25rem;
-   padding: .2em .6em
+ .MiddleScreenPopupBackground .MiddleScreenPopup.ApprovalInfoPopup .ApprovalInfoPopupBody .ApprovalInfoPopupActions .ApprovalInfoPopupActionButton {
+   font-size: 1.1rem
```

#### 535. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13800-L13802` → after: `L3238-L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3238-L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3238-L3242) · [Before (L13800-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13800-L13802)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table thead th .LobbyLeaderboardHeaderText {
-   margin: 0 auto;
-   max-width: 10em
+ .GameApprovalInfoDetails {
+   align-items: stretch;
+   display: flex;
+   flex-direction: column;
+   gap: 1rem
```

#### 536. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13805-L13807` → after: `L3245-L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3245-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3245-L3252) · [Before (L13805-L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13805-L13807)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr {
-   cursor: pointer;
-   position: relative
+ .GameApprovalInfoDetails .GameApprovalInfoSummary {
+   align-items: center;
+   border-radius: 0;
+   display: flex;
+   font-size: 1.1rem;
+   font-weight: 700;
+   gap: .5rem;
+   padding: .5rem .75rem
```

#### 537. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13810-L13813` → after: `L3255-L3257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3255-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3255-L3257) · [Before (L13810-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13810-L13813)

```diff
- @media(hover:hover) {
-   .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr:hover {
-     background-color: #b6830e
-   }
+ .GameApprovalInfoDetails .GameApprovalInfoSummary .svg-inline--fa {
+   flex-shrink: 0;
+   font-size: 1.4rem
```

#### 538. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13816-L13817` → after: `L3260-L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3260-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3260-L3261) · [Before (L13816-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13816-L13817)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr.pad-focused {
-   background-color: #b6830e
+ .GameApprovalInfoDetails .GameApprovalInfoSummary.Passed {
+   background-color: rgba(7, 148, 14, .25)
```

#### 539. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13820-L13823` → after: `L3264-L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3264-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3264-L3265) · [Before (L13820-L13823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13820-L13823)

```diff
- @media(hover:none) {
-   .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr:active {
-     background-color: #b6830e
-   }
+ .GameApprovalInfoDetails .GameApprovalInfoSummary.Passed .svg-inline--fa {
+   color: #1dd06d
```

#### 540. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13826-L13827` → after: `L3268-L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3268-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3268-L3269) · [Before (L13826-L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13826-L13827)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr:nth-of-type(2n) td .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .54)
+ .GameApprovalInfoDetails .GameApprovalInfoSummary.Failed {
+   background-color: rgba(204, 20, 20, .25)
```

#### 541. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13830-L13831` → after: `L3272-L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3272-L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3272-L3273) · [Before (L13830-L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13830-L13831)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr:nth-of-type(2n) td:nth-of-type(2n) .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .48)
+ .GameApprovalInfoDetails .GameApprovalInfoSummary.Failed .svg-inline--fa {
+   color: #ff8a80
```

#### 542. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13834-L13837` → after: `L3276-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3276-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3276-L3279) · [Before (L13834-L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13834-L13837)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td {
-   font-size: 1.4rem;
-   padding: .2em .6em;
-   position: relative
+ .GameApprovalInfoDetails .GameApprovalInfoRows {
+   display: flex;
+   flex-direction: column;
+   gap: .4rem
```

#### 543. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13840` → after: `L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3282) · [Before (L13840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13840)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td .PlayerPfpAndName {
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow {
```

#### 544. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13843-L13844` → after: `L3286-L3287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3286-L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3286-L3287) · [Before (L13843-L13844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13843-L13844)

```diff
-   gap: .5em;
-   justify-content: center
+   gap: .6rem;
+   padding: .4rem .6rem
```

#### 545. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13847-L13848` → after: `L3290-L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3290-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3290-L3294) · [Before (L13847-L13848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13847-L13848)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td:nth-of-type(2n) .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .64)
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow .svg-inline--fa {
+   flex-shrink: 0;
+   font-size: 1.1rem;
+   text-align: center;
+   width: 1.2rem
```

#### 546. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13851-L13852` → after: `L3297-L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3297-L3298) · [Before (L13851-L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13851-L13852)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td.LobbyLeaderboardValueHighlighted .LobbyLeaderboardValueText {
-   color: #fcd373
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow.Passed .svg-inline--fa {
+   color: #1dd06d
```

#### 547. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13855-L13860` → after: `L3301-L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3301-L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3301-L3302) · [Before (L13855-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13855-L13860)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueText {
-   margin: 0 auto;
-   max-width: 24em;
-   position: relative;
-   text-align: center;
-   z-index: 2
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow.Failed .svg-inline--fa {
+   color: #ff8a80
```

#### 548. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13863-L13870` → after: `L3305-L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3305-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3305-L3310) · [Before (L13863-L13870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13863-L13870)

```diff
- .LobbyLeaderboardContainer .LobbyLeaderboard table tbody tr td .LobbyLeaderboardValueBg {
-   background-color: rgba(57, 73, 128, .72);
-   height: 100%;
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 1
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow .GameApprovalInfoRowText {
+   display: flex;
+   flex-direction: column;
+   flex-grow: 1;
+   gap: .05rem;
+   min-width: 0
```

#### 549. `bundles/bloxd.io/chunks/css/110.css` (Changed code · before: `L13873-L13875` → after: `L3313-L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efcR3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-339e23ef5a3063c042c76c155de288c16e3ac62302f303e3f615f189f9853efc) · [After (L3313-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/110.css#L3313-L3320) · [Before (L13873-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/110.css#L13873-L13875)

```diff
- .Table {
-   border-collapse: collapse;
-   width: 100%
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow .GameApprovalInfoRowText .GameApprovalInfoRowLabel {
+   font-size: .9rem;
+   font-weight: 700
+ }
+ 
+ .GameApprovalInfoDetails .GameApprovalInfoRows .GameApprovalInfoRow .GameApprovalInfoRowText .GameApprovalInfoRowValue {
+   color: #cfcfcf;
+   font-size: .8rem
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/124.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/124.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469)

#### 1. `bundles/bloxd.io/chunks/css/124.css` (Changed code · before: `L290-L293` → after: `L100-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469) · [After (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/124.css#L100-L106) · [Before (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/124.css#L290-L293)

```diff
- .StudioTable {
-   background-color: #3c4b68;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
+ .StudioLayout {
+   align-items: stretch;
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   background: #22283b;
```

#### 2. `bundles/bloxd.io/chunks/css/124.css` (Changed code · before: `L295` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/124.css#L108-L116) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/124.css#L295)

```diff
-   text-align: left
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

#### 3. `bundles/bloxd.io/chunks/css/124.css` (Changed code · before: `L298-L299` → after: `L119-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469) · [After (L119-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/124.css#L119-L125) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/124.css#L298-L299)

```diff
- .StudioTable thead {
-   background-color: #394980
+ .StudioLayout .StudioLayoutRight {
+   background: #2b3249;
+   display: flex;
+   flex: 1 0;
+   flex-direction: column;
+   min-width: 0;
+   padding-left: var(--notchLeft)
```

#### 4. `bundles/bloxd.io/chunks/css/124.css` (Changed code · before: `L302-L336` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/124.css#L128-L129) · [Before (L302-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/124.css#L302-L336)

```diff
- .StudioTable thead th {
-   color: #a4a4a4;
-   font-size: .85em;
-   font-weight: 800;
-   padding: .75rem 1rem;
-   text-transform: uppercase
- }
- 
- .StudioTable tbody tr {
-   border-top: 1px solid hsla(0, 0%, 95%, .1);
-   cursor: pointer
- }
- 
- @media(hover:hover) {
-   .StudioTable tbody tr:hover {
-     background-color: #394980
- ... (19 more removed lines; see GitHub link above)
+ .StudioLayout .StudioLayoutRight .StudioTop {
+   box-sizing: border-box;
```

#### 5. `bundles/bloxd.io/chunks/css/124.css` (Changed code · before: `L338-L352` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/124.css#L131-L133) · [Before (L338-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/124.css#L338-L352)

```diff
-   gap: .75rem
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableThumbnail {
-   aspect-ratio: 3/2;
-   border-radius: 0;
-   flex-shrink: 0;
-   height: 3rem;
-   overflow: hidden;
-   position: relative
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
-   height: 100%;
-   object-fit: cover;
+   flex-direction: column;
+   gap: 1rem;
+   padding: 1rem;
```

#### 6. `bundles/bloxd.io/chunks/css/124.css` (Changed code · before: `L356-L357` → after: `L137-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5dccbc9d788c8493e99048a77ba6aac75179f3f5738b7a88230e673135982469) · [After (L137-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/124.css#L137-L143) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/124.css#L356-L357)

```diff
- .StudioTable .StudioTableGameCell .StudioTableGameName {
-   font-weight: 800
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav {
+   grid-gap: 2rem;
+   align-items: center;
+   display: grid;
+   font-size: 1.6rem;
+   gap: 2rem;
+   grid-template-columns: 1fr auto 1fr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/126.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/126.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0)

#### 1. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L1-L2` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L1) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L1-L2)

```diff
- .SchematicPage {
-   box-sizing: border-box;
+ .StudioPage {
```

#### 2. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L5-L23` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L4-L13) · [Before (L5-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L5-L23)

```diff
-   position: relative;
-   width: 100%
- }
- 
- .SchematicPage>* {
-   flex-shrink: 0
- }
- 
- .SchematicPage.SchematicPagePopupVariant {
-   height: 70rem;
-   overflow-x: hidden;
-   overflow-y: auto
- }
- 
- .SchematicPage .SchematicPageBody {
-   align-items: flex-start;
- ... (3 more removed lines; see GitHub link above)
+   gap: 1.5rem;
+   margin: 0 auto;
+   max-width: 100rem;
+   padding-bottom: 4rem
+ }
+ 
+ .StudioPage .StudioPageHeader {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
```

#### 3. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L25-L59` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L15-L29) · [Before (L25-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L25-L59)

```diff
-   padding-bottom: 1rem;
-   width: 100%
- }
- 
- .SchematicPage .SchematicPageBody>* {
-   flex-shrink: 0
- }
- 
- .SchematicPage .BackButton {
-   font-size: 1.5rem
- }
- 
- .SchematicPage .PublishingPolicyLink {
-   align-self: flex-start
- }
- 
- ... (19 more removed lines; see GitHub link above)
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

#### 4. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L62-L72` → after: `L32-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L32-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L32-L62) · [Before (L62-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L62-L72)

```diff
-   font-weight: 600;
-   height: 4rem;
-   max-height: 4rem;
-   max-width: 100%;
-   min-height: 4rem;
-   min-width: 100%;
-   width: 100%
- }
- 
- .SchematicPage .SchematicPageFooter {
-   align-items: center;
+   padding: 4rem 0;
+   text-align: center
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardBanner {
+   background-color: rgba(255, 185, 20, .12);
+   border-left: .2rem solid #ffb914;
+   display: flex;
+   flex-direction: column;
+   font-size: .9rem;
+   gap: .35rem;
+   padding: .75rem 1rem
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardCategories,
+ .StudioLeaderboard .StudioLeaderboardScopes {
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L74-L139` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L64-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L64-L76) · [Before (L74-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L74-L139)

```diff
-   bottom: 0;
-   box-sizing: border-box;
-   display: flex;
-   font-size: 1.2rem;
-   gap: .75rem;
-   justify-content: flex-end;
-   padding: 1rem;
-   position: sticky;
-   width: 100%
- }
- 
- .SchematicPage .SchematicPageFooterStatus {
-   align-items: center;
-   color: #ffb914;
-   display: flex;
-   font-weight: 700;
- ... (50 more removed lines; see GitHub link above)
+   cursor: inherit;
+   font-size: .85rem
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardOwner .ProfilePreviewLeft {
+   transform: none
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardEngagementScore {
+   font-weight: 800
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition {
```

#### 6. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L141-L315` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L78-L83) · [Before (L141-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L141-L315)

```diff
-   font-size: 1rem;
-   padding-bottom: .5rem;
-   text-align: left
- }
- 
- .BloxdForm .SectionBody {
-   align-items: center;
-   border: 2px solid #303a59;
-   border-radius: 0;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   padding: .5rem;
-   position: relative
- }
- 
- ... (159 more removed lines; see GitHub link above)
+   font-weight: 800;
+   white-space: nowrap
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition .StudioLeaderboardPositionItem {
+   -ms-interpolation-mode: nearest-neighbor;
```

#### 7. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L416-L732` → after: `L89-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L89-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L89-L107) · [Before (L416-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L416-L732)

```diff
-   object-fit: contain;
-   width: 100%
- }
- 
- .PluginCard .PluginCardBody {
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .15rem;
-   min-width: 0;
-   text-align: left
- }
- 
- .PluginCard .PluginCardTitle {
-   color: #f2f2f2;
-   font-size: 1.2rem;
- ... (301 more removed lines; see GitHub link above)
+   margin-right: .4rem;
+   vertical-align: -.35rem;
+   width: 1.5rem
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition {
+   color: var(--studioTopRankColour)
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition.StudioLeaderboardTopPosition1 {
+   --studioTopRankColour: #5ce1d8
+ }
+ 
+ .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition.StudioLeaderboardTopPosition2 {
+   --studioTopRankColour: #ffb914
+ }
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L811-L837` → after: `L186-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L186-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L186-L292) · [Before (L811-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L811-L837)

```diff
- .PublishButtonContainer {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   justify-content: flex-start
- }
- 
- .PublishButtonContainer .ButtonBody {
-   padding: .5rem 1rem
- }
- 
- .PublishButtonContainer .ButtonBody .fa-info-circle {
-   color: #cfcfcf
- }
- 
- ... (11 more removed lines; see GitHub link above)
+ .Table {
+   border-collapse: collapse;
+   width: 100%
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
+ 
+ @keyframes rainbowShimmerPosition {
+ ... (91 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L840-L861` → after: `L295-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L295-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L295-L346) · [Before (L840-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L840-L861)

```diff
-   color: #fcd373;
-   flex-basis: 100%;
-   font-size: .95rem;
-   font-weight: 600;
-   padding: .6rem .9rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailPolicyError,
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadError {
-   background-color: #e34f4f;
-   border: 1px solid #e34f4f;
-   color: #fff;
-   font-size: 1rem;
-   padding: .1rem .6rem .4rem;
-   text-shadow: 0 0 0 #000
- }
- ... (6 more removed lines; see GitHub link above)
+   text-align: left
+ }
+ 
+ .StudioTable thead {
+   background-color: #394980
+ }
+ 
+ .StudioTable thead th {
+   color: #a4a4a4;
+   font-size: .85em;
+   font-weight: 800;
+   padding: .75rem 1rem;
+   text-transform: uppercase
+ }
+ 
+ .StudioTable tbody tr {
+ ... (36 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L865-L1097` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L350) · [Before (L865-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L865-L1097)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .SchematicPopupTitle {
-   margin: .15rem 0 .85rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner.ThumbnailUploaderSuccess {
-   overflow: hidden
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploaderInner .ThumbnailUploadSuccessOverlay {
-   align-items: center;
-   background-color: #303a59;
-   display: flex;
-   flex-direction: column;
-   gap: 2rem;
-   height: 100%;
-   justify-content: center;
- ... (217 more removed lines; see GitHub link above)
+ .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
```

#### 11. `bundles/bloxd.io/chunks/css/126.css` (Changed code · before: `L1103-L1165` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33ada99f146fe798cd0f8c9db5e363cde2978fd071ad109d0068631bfe9807f0) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/126.css#L356) · [Before (L1103-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/126.css#L1103-L1165)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput {
-   border: 2px solid transparent;
-   box-sizing: border-box;
-   font-size: 1.5rem;
-   font-weight: 700;
-   margin-top: 1rem;
-   padding: .25rem .75rem;
-   text-align: center;
-   width: 100%
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e34f4f
- }
- ... (47 more removed lines; see GitHub link above)
+ .StudioTable .StudioTableGameCell .StudioTableGameName {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/147.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/147.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66)

#### 1. `bundles/bloxd.io/chunks/css/147.css` (Changed code · before: `L1-L8` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a3e59919c6015bdfe00d8b9b2dead3b2c732feafefecfd90e3c01a7d99195e66) · [After (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/147.css#L1-L3) · [Before (L1-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/147.css#L1-L8)

```diff
- .AuthCallback {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   height: 100vh;
-   height: 100dvh;
-   justify-content: center;
-   width: 100vw
+ .WorldCodeAiExternalLink {
+   text-decoration: underline;
+   white-space: nowrap
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/150.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/150.css` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776)

#### 1. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L1` → after: `L1-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L1-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L1-L42) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L1)

```diff
- .ShaderPackCategory .ShaderPackIntro {
+ .ShaderPackBrowse {
+   display: flex;
+   flex-direction: column;
+   font-weight: 700;
+   gap: .5rem;
+   padding-bottom: 1rem;
+   width: 100%
+ }
+ 
+ .ShaderPackBrowse .BackButton {
+   font-size: 2rem;
+   padding-left: .3rem
+ }
+ 
+ .ShaderPackBrowse .ShaderPackBrowseHeader {
+   background-color: rgba(57, 73, 128, .4);
+ ... (26 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L3-L8` → after: `L44-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L44-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L44-L217) · [Before (L3-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L3-L8)

```diff
-   font-size: 1.1rem;
-   margin-bottom: .5rem
- }
- 
- .ShaderPackCategory .ShaderPackChoices {
-   margin-bottom: .75rem;
+   cursor: pointer;
+   display: flex;
+   font-weight: inherit;
+   gap: .3em;
+   justify-content: center;
+   line-height: 1em;
+   min-width: 6.6em;
+   padding: .3em .45em .3em .6em;
+   text-shadow: none;
+   transition: border-color .2s, color .2s
+ }
+ 
+ @media(hover:hover) {
+   .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs .ShaderPackBrowseSort .BloxdDropdownControl:hover {
+     border-color: #b6830e
+   }
+ ... (158 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L12-L15` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L221-L224) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L12-L15)

```diff
- .ShaderPackCategory .ShaderPackChoices .SegmentedToggleOption {
-   align-items: center;
-   display: flex;
-   flex: 1 1;
+ .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseMessage {
+   align-items: center;
+   color: #a4a4a4;
+   display: flex;
```

#### 4. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L17` → after: `L226-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L226-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L226-L253) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L17)

```diff
-   gap: .25em;
+   font-size: 1.2rem;
+   gap: 1rem;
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
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L19-L27` → after: `L255-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L255-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L255-L338) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L19-L27)

```diff
-   padding: .8em .4em
- }
- 
- .ShaderPackCategory .ShaderPackChoices .ShaderPackChoiceTitle {
-   font-size: 1.5rem;
-   font-weight: 700
- }
- 
- .ShaderPackCategory .ShaderPackChoices .ShaderPackChoiceSubtitle {
+   padding: .35rem
+ }
+ 
+ .ShaderPackCard .ShaderPackCardTile {
+   aspect-ratio: 3/2;
+   background-color: #394980;
+   border: none;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   overflow: hidden;
+   position: relative;
+   transition: transform .2s
+ }
+ 
+ @media(hover:hover) {
+   .ShaderPackCard .ShaderPackCardTile:hover {
+ ... (68 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L29` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L340) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L29)

```diff
-   -webkit-line-clamp: 2;
+   color: #85baff;
```

#### 7. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L31-L32` → after: `L342-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L342-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L342-L390) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L31-L32)

```diff
-   font-size: .95rem;
-   max-width: 100%;
+   font-size: .9rem;
+   overflow-x: hidden;
+   overflow-y: hidden;
+   text-overflow: ellipsis;
+   white-space: nowrap;
+   white-space: normal
+ }
+ 
+ .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText .ShaderPackCardNotice.Warning {
+   color: #fcd373
+ }
+ 
+ .ShaderPackCard .ShaderPackCardStats {
+   display: flex;
+   gap: .4rem;
+   pointer-events: none;
+ ... (33 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L34-L52` → after: `L392-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L392-L401) · [Before (L34-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L34-L52)

```diff
-   overflow-wrap: anywhere
- }
- 
- .ShaderPackCategory .ShaderPackListingLink {
-   color: #ffb914;
-   text-decoration: underline
- }
- 
- .ShaderPackCategory .ShaderPackBrowseLink {
-   display: block;
-   margin-bottom: .75rem
- }
- 
- .ShaderPackCategory .ShaderPackBrowseLink .ShaderPackBrowseButton {
-   font-size: 1.6rem
- }
- ... (3 more removed lines; see GitHub link above)
+   pointer-events: none;
+   position: absolute
+ }
+ 
+ .ShaderPackCardTile .ShaderPackPreviewsNotice {
+   --diagonal: 33.690067526deg
+ }
+ 
+ .ShaderPackPreviewsNotice>span {
+   background-color: rgba(38, 52, 93, .85);
```

#### 9. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L54-L78` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L403-L404) · [Before (L54-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L54-L78)

```diff
-   font-size: 1rem;
-   overflow-wrap: anywhere;
-   padding: .4rem .5rem;
-   text-shadow: 0 0 0 #000
- }
- 
- .ShaderPackCategory .ShaderPackSummary {
-   display: flex;
-   flex-direction: column;
-   gap: .75rem
- }
- 
- .ShaderPackCategory .ShaderPackSummary.KeptAside>* {
-   opacity: .45
- }
- 
- ... (9 more removed lines; see GitHub link above)
+   flex: none;
+   font-size: 4.5cqw;
```

#### 10. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L80-L112` → after: `L406-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L406-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L406-L412) · [Before (L80-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L80-L112)

```diff
-   overflow-wrap: anywhere
- }
- 
- .ShaderPackCategory .ShaderPackSummary .ShaderPackAuthor {
-   color: #a4a4a4;
-   font-size: 1rem;
-   overflow-wrap: anywhere
- }
- 
- .ShaderPackCategory .ShaderPackSummary .ShaderPackDescription {
-   font-size: 1rem;
-   margin-top: .3rem;
-   overflow-wrap: anywhere;
-   white-space: pre-wrap
- }
- 
- ... (17 more removed lines; see GitHub link above)
+   opacity: .5;
+   padding: .2em .6em;
+   text-align: center;
+   text-transform: uppercase;
+   transform: rotate(var(--diagonal));
+   white-space: nowrap;
+   width: 150cqw
```

#### 11. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L214-L221` → after: `L514-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L514-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L514-L546) · [Before (L214-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L214-L221)

```diff
- .ShaderPackDropZone {
-   align-items: center;
-   border: 1px solid #ffb914;
-   border-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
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
+   border-radius: 0;
+   color: inherit;
+   cursor: pointer;
+   flex-shrink: 0;
+   font: inherit;
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/css/150.css` (Changed code · before: `L223-L269` → after: `L548-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5a332a6542e68d33c20ff65032bc601402b904766930b9a7b5a2581241b8b776) · [After (L548-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/150.css#L548-L553) · [Before (L223-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/150.css#L223-L269)

```diff
-   min-height: 12rem;
-   padding: 2rem 1rem
- }
- 
- .ShaderPackDropZone .ShaderPackDropZoneIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: opacity .3s
- }
- 
- .ShaderPackDropZone .ShaderPackDropZoneInstructions {
-   color: #cfcfcf;
-   font-size: 1.2rem;
-   text-align: center
- }
- ... (31 more removed lines; see GitHub link above)
+   position: absolute
+ }
+ 
+ .ShaderPackViewPicker .ShaderPackViewOption.Selected {
+   border-color: #ffb914
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/185.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/185.css` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14af)

#### 1. `bundles/bloxd.io/chunks/css/185.css` (Changed code · before: `L100` → after: `L2282-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14afR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14af) · [After (L2282-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/185.css#L2282-L2294) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/185.css#L100)

```diff
- .Crosshair {
+ .GameBackgroundScreen.BedwarsResultsScreen {
+   z-index: 7
+ }
+ 
+ .BedwarsResultsScreen {
+   animation: fadeIn .25s ease-out both;
+   background: rgba(26, 31, 46, .6);
+   box-sizing: border-box;
+   padding: max(var(--notchTop), 1rem) max(var(--notchRight), 1rem) max(var(--notchBottom), 1rem) max(var(--notchLeft), 1rem)
+ }
+ 
+ .BedwarsResultsScreen .BedwarsResults {
+   --result: #ffb914;
```

#### 2. `bundles/bloxd.io/chunks/css/185.css` (Changed code · before: `L104-L105` → after: `L2298-L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14afR2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14af) · [After (L2298-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/185.css#L2298-L2323) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/185.css#L104-L105)

```diff
-   font-size: 1.3rem;
-   font-weight: 900;
+   flex-direction: column;
+   gap: 1.2rem;
+   max-height: 100%
+ }
+ 
+ .BedwarsResultsScreen .BedwarsResults.Lost {
+   --result: #f2f2f2
+ }
+ 
+ .BedwarsResultsScreen .BedwarsResultsTop {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: .4rem;
+   text-align: center
+ }
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/185.css` (Changed code · before: `L107-L153` → after: `L2325-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14afR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14af) · [After (L2325-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/185.css#L2325-L2348) · [Before (L107-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/185.css#L107-L153)

```diff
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
- 
- .GunCrosshairWrapper {
- ... (31 more removed lines; see GitHub link above)
+   min-height: 0
+ }
+ 
+ .BedwarsResultsScreen .BedwarsResultsMvp {
+   align-items: center;
+   background: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: .3rem;
+   justify-content: center;
+   padding: 1.2rem .8rem .8rem;
+   position: relative;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/185.css` (Changed code · before: `L155-L230` → after: `L2350-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14afR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8316fac4dfe28299042e8b715206b8e68dd93287e444ce5e4cfd6842c8ce14af) · [After (L2350-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/185.css#L2350-L2546) · [Before (L155-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/185.css#L155-L230)

```diff
-   top: 0;
-   width: 100%
- }
- 
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine1,
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine2 {
-   position: absolute
- }
- 
- .GunCrosshairOverlayWrapper .GunCrosshairOverlayLine1 {
-   border-top: 1px dashed #000;
-   height: 1px;
-   left: 0;
-   top: 50%;
-   translate: 0 -25%;
-   width: 100%
- ... (60 more removed lines; see GitHub link above)
+   top: -1.4rem
+ }
+ 
+ .BedwarsResultsScreen .BedwarsResultsMvp .BedwarsResultsMvpHead {
+   font-size: 3rem;
+   isolation: isolate;
+   margin-bottom: .3em
+ }
+ 
+ .BedwarsResultsScreen .BedwarsResultsMvp .BedwarsResultsMvpLabel {
+   color: #ffb914;
+   font-size: .85rem;
+   letter-spacing: .12em;
+   position: relative;
+   text-transform: uppercase
+ }
+ ... (181 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/221.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/221.css` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063)

#### 1. `bundles/bloxd.io/chunks/css/221.css` (Changed code · before: `L1-L4` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063) · [After (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/221.css#L1-L3) · [Before (L1-L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/221.css#L1-L4)

```diff
- .SleepingOverlay {
-   align-items: center;
-   background-color: rgba(26, 31, 46, .85);
-   contain: layout style paint;
+ .PromptGenericPopup.RankBenefitPopup {
+   align-items: center;
+   box-sizing: border-box;
```

#### 2. `bundles/bloxd.io/chunks/css/221.css` (Changed code · before: `L7-L31` → after: `L6-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063) · [After (L6-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/221.css#L6-L92) · [Before (L7-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/221.css#L7-L31)

```diff
-   height: 100%;
-   isolation: isolate;
-   justify-content: center;
-   left: 0;
-   pointer-events: auto;
-   position: fixed;
-   top: 0;
-   width: 100%;
-   z-index: 12
- }
- 
- .SleepingOverlay.enter {
-   opacity: 0
- }
- 
- .SleepingOverlay.enter-active,
- ... (9 more removed lines; see GitHub link above)
+   max-height: calc(100dvh - 5rem);
+   max-width: min(90vw, 34rem);
+   overflow-x: hidden;
+   overflow-y: auto;
+   text-align: center
+ }
+ 
+ @media(max-height:500px) {
+   .PromptGenericPopup.RankBenefitPopup {
+     max-width: min(90vw, 48rem)
+   }
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupLogo {
+   flex-shrink: 0;
+   height: 4.5rem;
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/221.css` (Changed code · before: `L33-L50` → after: `L94-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063) · [After (L94-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/221.css#L94-L109) · [Before (L33-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/221.css#L33-L50)

```diff
-   flex-direction: column;
-   padding: 0 1rem
- }
- 
- .SleepingOverlay .SleepingOverlayBody,
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList {
-   align-items: center;
-   display: flex;
-   gap: 1.5rem;
-   justify-content: center;
-   min-width: auto;
-   width: 100%
- }
- 
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .ButtonBody {
-   align-items: center;
- ... (2 more removed lines; see GitHub link above)
+   font-size: max(1.75rem, 18px);
+   min-height: max(3.5rem, 52px)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton:not(.DisabledNewButton) {
+   background-image: linear-gradient(180deg, #fcd373, #ffb914 45%, #ff922b);
+   border-color: #ffb914;
+   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), .2rem .25rem 0 rgba(0, 0, 0, .32)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeSave {
+   background-color: #1dd06d;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #1a1f2e;
+   font-size: .8rem;
+   font-size: max(1.15rem, 13px);
```

#### 4. `bundles/bloxd.io/chunks/css/221.css` (Changed code · before: `L52-L122` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/221.css#L111) · [Before (L52-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/221.css#L52-L122)

```diff
-   gap: 0;
-   justify-content: center;
-   padding: .5rem 1rem
- }
- 
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .ButtonBody .SleepingOverlayPerkTitle {
-   align-items: center;
-   display: flex;
-   font-size: 2rem;
-   font-weight: 800;
-   justify-content: center;
-   min-width: auto
- }
- 
- .SleepingOverlay .SleepingOverlayBody .SleepingOverlayPerkList .ButtonBody .SleepingOverlayPerkDescription {
-   -webkit-line-clamp: 2;
- ... (55 more removed lines; see GitHub link above)
+   padding: .15rem .7rem;
```

#### 5. `bundles/bloxd.io/chunks/css/221.css` (Changed code · before: `L125-L172` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/221.css#L114-L115) · [Before (L125-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/221.css#L125-L172)

```diff
-   top: 50%;
-   transform: translateY(-50%) translateX(-50%);
-   z-index: 1
- }
- 
- .DamageIndicator {
-   border: .4rem solid transparent;
-   border-radius: 50%;
-   border-top-color: #fc6464;
-   height: 3vw;
-   width: 3vw
- }
- 
- .DamageIndicator.DamageIndicatorFullCircle {
-   border-color: #fc6464
- }
- ... (32 more removed lines; see GitHub link above)
+   right: .5rem;
+   text-shadow: none;
```

#### 6. `bundles/bloxd.io/chunks/css/221.css` (Changed code · before: `L174-L189` → after: `L117-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063) · [After (L117-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/221.css#L117-L265) · [Before (L174-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/221.css#L174-L189)

```diff
-   transform: translateX(-50%);
-   width: .7rem
- }
- 
- .SoundDirections .SoundCue.SoundCue-combat:before,
- .SoundDirections .SoundCue.SoundCue-explosion:before {
-   height: .35rem;
-   width: 1.4rem
- }
- 
- .SoundDirections .SoundCue.SoundCueAway {
-   visibility: hidden
- }
- 
- .SoundDirections .SoundCue.SoundCueIdle {
-   display: none
+   transform: translateY(-55%) rotate(3deg);
+   white-space: nowrap;
+   z-index: 2
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy {
+   margin-top: .5rem
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .NewButton {
+   font-size: max(1.25rem, 14px)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .ButtonBody {
+   align-items: center;
+   display: flex;
+ ... (133 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/221.css` (Changed code · before: `L291-L294` → after: `L367-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063) · [After (L367-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/221.css#L367-L666) · [Before (L291-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/221.css#L291-L294)

```diff
- .Crosshair {
-   align-items: center;
-   color: #fff;
-   display: flex;
+ .HyperRankTilePerks {
+   grid-gap: .35rem 1.6rem;
+   display: grid;
+   font-weight: 800;
+   gap: .35rem 1.6rem;
+   grid-template-columns: repeat(2, max-content);
+   list-style: none;
+   margin: 0 0 auto;
+   padding: 0
+ }
+ 
+ .HyperRankTilePerks li {
+   align-items: center;
+   display: flex;
+   gap: .5rem;
+   white-space: nowrap
+ ... (284 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/css/221.css` (Changed code · before: `L297-L421` → after: `L696-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2981956cf807e55f4b16402bebd3a8e1132796b8b45ac1755ea22e1a5a6c6063) · [After (L696-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/221.css#L696-L733) · [Before (L297-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/221.css#L297-L421)

```diff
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
- 
- ... (109 more removed lines; see GitHub link above)
+   text-align: right;
+   white-space: nowrap;
+   width: 2.4em
+ }
+ 
+ .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
+   animation: HyperRankGameBenefitPulse .9s ease-in-out 2;
+   background-color: rgba(255, 185, 20, .15);
+   box-shadow: inset 0 0 0 .15rem #ffb914
+ }
+ 
+ @media(prefers-reduced-motion:reduce) {
+   .HyperRankPerkTiles .HyperRankPerkTile.HyperRankGameBenefits .HyperRankGameBenefitFocused {
+     animation: none
+   }
+ }
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/240.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/240.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49)

#### 1. `bundles/bloxd.io/chunks/css/240.css` (Changed code · before: `L1779-L1788` → after: `L100-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49) · [After (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/240.css#L100-L104) · [Before (L1779-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/240.css#L1779-L1788)

```diff
- .ContainmentBoardPanel.ContainmentLocatorPanel {
-   --tile-icon: 4.4em;
-   --detail-icon: 5em;
-   background: #1a2920;
-   font-weight: 800
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly {
-   animation: LocatorBuzz 3.2s ease-in-out infinite;
-   height: 1.5em;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
+   display: flex;
+   flex-direction: column;
+   max-height: 90vh;
+   max-height: 90dvh;
```

#### 2. `bundles/bloxd.io/chunks/css/240.css` (Changed code · before: `L1790-L1889` → after: `L106-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49) · [After (L106-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/240.css#L106-L256) · [Before (L1790-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/240.css#L1790-L1889)

```diff
-   position: absolute;
-   width: 1.5em
- }
- 
- @media(prefers-reduced-motion:reduce) {
-   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly {
-     animation: none
-   }
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly img {
-   animation: LocatorWings .1s steps(2) infinite;
-   display: block;
-   height: 100%;
-   image-rendering: pixelated
- }
- ... (84 more removed lines; see GitHub link above)
+   position: relative
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
+     box-sizing: border-box;
+     max-width: none;
+     width: calc(100vw - 2rem)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
+   display: flex;
+   flex-direction: column;
+   max-width: 75vw;
+   min-height: 0;
+ ... (135 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/240.css` (Changed code · before: `L1893-L1929` → after: `L260-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49) · [After (L260-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/240.css#L260-L282) · [Before (L1893-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/240.css#L1893-L1929)

```diff
-   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag:hover {
-     background: #c3cea5
-   }
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag.pad-focused {
-   background: #c3cea5
- }
- 
- @media(hover:none) {
-   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag:active {
-     background: #c3cea5
-   }
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag.Selected.Armed {
- ... (21 more removed lines; see GitHub link above)
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets .OnboardingPreset:hover {
+     transform: scale(1.05)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets .OnboardingPreset.pad-focused {
+   transform: scale(1.05)
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets .OnboardingPreset.OnboardingPresetSelected {
+   background-color: rgba(255, 185, 20, .15);
+   border-color: #ffb914
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingPresets .OnboardingPreset .OnboardingPresetImage {
+   aspect-ratio: 4/5;
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/240.css` (Changed code · before: `L1932-L1967` → after: `L285-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49) · [After (L285-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/240.css#L285-L399) · [Before (L1932-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/240.css#L1932-L1967)

```diff
-   color: #0e230f
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag .BoardChip.Short {
-   color: #cc1414
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .BoardBadge.Armed {
-   background: #1dd06d;
-   color: #0f0f0f
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDetail {
-   background: #161f19;
-   padding-top: 1.2em
- }
- ... (20 more removed lines; see GitHub link above)
+   box-sizing: content-box;
+   color: inherit;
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
+ @media(pointer:coarse) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions {
+     box-sizing: border-box;
+     min-height: 44px;
+ ... (99 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/240.css` (Changed code · before: `L1969-L2068` → after: `L401-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-f784758a74329dc4744f237d95a3dd2fb34b32c7197a4522402176e0af294e49) · [After (L401-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/240.css#L401-L488) · [Before (L1969-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/240.css#L1969-L2068)

```diff
-   padding: .2em
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel .BoardDescription {
-   color: #0e230f
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel .LocatorUsage {
-   border-top: 2px dashed #6e8155;
-   padding-top: .6em
- }
- 
- .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel .LocatorAttuned {
-   color: #cc1414;
-   font-size: .9em;
-   font-weight: 900
- ... (84 more removed lines; see GitHub link above)
+   cursor: pointer;
+   transition: transform .15s
+ }
+ 
+ @media(hover:hover) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch:hover {
+     transform: scale(1.1)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch.pad-focused {
+   transform: scale(1.1)
+ }
+ 
+ @media(hover:none) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch:active {
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/243.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/243.css` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858)

#### 1. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L1-L2` → after: `L1-L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1-L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1-L4) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L1-L2)

```diff
- .GameBackgroundScreen.GiftOpeningScreen {
-   z-index: 17
+ .WholeAppWrapper .WholeAppWrapperInner .tooltip-container.BoardChipTooltipBox {
+   --tooltipBackground: #22283b;
+   padding: 0;
+   white-space: normal
```

#### 2. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L5` → after: `L7-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L7-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L7-L126) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L5)

```diff
- .GiftOpening {
+ .WholeAppWrapper .WholeAppWrapperInner .tooltip-container.BoardChipTooltipBox[data-popper-placement*=bottom] .tooltip-arrow:after,
+ .WholeAppWrapper .WholeAppWrapperInner .tooltip-container.BoardChipTooltipBox[data-popper-placement*=bottom] .tooltip-arrow:before {
+   border-bottom-color: #ffb914
+ }
+ 
+ .WholeAppWrapper .WholeAppWrapperInner .tooltip-container.BoardChipTooltipBox .BoardChipTooltip {
+   border-top: .2em solid #ffb914;
+   display: flex;
+   flex-direction: column;
+   font-size: max(1.1rem, 13px, min(.9166666667vw, 1.6296296296vh));
+   line-height: 1.4;
+   max-width: 19em;
+   min-width: 11em;
+   text-align: left
+ }
+ 
+ ... (104 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L9` → after: `L148-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L148-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L148-L1322) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L9)

```diff
-   position: fixed
+   pointer-events: none;
+   position: absolute;
+   z-index: 2
+ }
+ 
+ .ContainmentBoardPanel .BoardHeader {
+   align-items: center;
+   background: #394980;
+   border-bottom: 1px solid #0f0f0f;
+   box-sizing: border-box;
+   display: flex;
+   gap: .8em;
+   justify-content: flex-end;
+   min-height: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
+   padding: .5em .6em .5em 1em;
+   position: relative
+ ... (1159 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L12-L16` → after: `L1325-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1325-L1326) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L12-L16)

```diff
- .GiftOpening .GiftOpeningBackdrop {
-   animation: fadeIn .3s ease-out;
-   background: radial-gradient(circle at 50% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%);
-   inset: 0;
-   position: absolute
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardTiles .BoardTile {
+   background: #4d6a16
```

#### 5. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L19-L26` → after: `L1329-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1329-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1329-L1349) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L19-L26)

```diff
- .GiftOpening .GiftOpeningRays {
-   background: repeating-conic-gradient(from 0deg, color-mix(in srgb, var(--gift-tier) 45%, transparent) 0deg 7deg, transparent 7deg 30deg);
-   height: 90vmax;
-   left: 50%;
-   -webkit-mask-image: radial-gradient(closest-side, #000 0, rgba(0, 0, 0, .5) 42%, transparent 100%);
-   mask-image: radial-gradient(closest-side, #000 0, rgba(0, 0, 0, .5) 42%, transparent 100%);
-   opacity: 0;
-   pointer-events: none;
+ @media(hover:hover) {
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardTiles .BoardTile:hover {
+     background: #57771a
+   }
+ }
+ 
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardTiles .BoardTile.pad-focused {
+   background: #57771a
+ }
+ 
+ @media(hover:none) {
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardTiles .BoardTile:active {
+     background: #57771a
+   }
+ }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L28-L31` → after: `L1351-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1351-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1351-L1352) · [Before (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L28-L31)

```diff
-   top: 50%;
-   transition: opacity .4s ease-out;
-   translate: -50% -50%;
-   width: 90vmax
+   right: 0;
+   top: 0
```

#### 7. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L34-L38` → after: `L1355-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1355-L1357) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L34-L38)

```diff
- .GiftOpening.GiftOpeningPhase_card .GiftOpeningRays,
- .GiftOpening.GiftOpeningPhase_done .GiftOpeningRays,
- .GiftOpening.GiftOpeningPhase_reveal .GiftOpeningRays {
-   animation: giftOpeningRaysTurn 5s cubic-bezier(.2, .6, .3, 1) both;
-   opacity: 1
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardBadge.Muted {
+   background: #263509;
+   color: #f2f2f2
```

#### 8. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L41-L44` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1360-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1360-L1361) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L41-L44)

```diff
- .GiftOpening.GiftOpeningPhase_card .GiftOpeningRays:after,
- .GiftOpening.GiftOpeningPhase_done .GiftOpeningRays:after,
- .GiftOpening.GiftOpeningPhase_reveal .GiftOpeningRays:after {
-   animation: giftOpeningRaysTurnBack 5s cubic-bezier(.2, .6, .3, 1) both
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetail {
+   background: #2f420d
```

#### 9. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L47-L50` → after: `L1364-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1364-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1364-L1366) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L47-L50)

```diff
- .GiftOpening.GiftOpeningPhase_card.GiftOpeningTier1 .GiftOpeningRays,
- .GiftOpening.GiftOpeningPhase_done.GiftOpeningTier1 .GiftOpeningRays,
- .GiftOpening.GiftOpeningPhase_reveal.GiftOpeningTier1 .GiftOpeningRays {
-   opacity: .5
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetailIcon {
+   background: linear-gradient(#9cc23a, #9cc23a) left .22em top .22em/.15em .15em no-repeat, linear-gradient(#9cc23a, #9cc23a) right .22em top .22em/.15em .15em no-repeat, linear-gradient(#9cc23a, #9cc23a) left .22em bottom .22em/.15em .15em no-repeat, linear-gradient(#9cc23a, #9c … [truncated]
+   border: 1px solid #0f0f0f
```

#### 10. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L53-L57` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1369-L1370) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L53-L57)

```diff
- .GiftOpening.GiftOpeningTier3 .GiftOpeningRays:after {
-   background: repeating-conic-gradient(from 15deg, rgba(255, 240, 200, .22) 0deg 3deg, transparent 3deg 22deg);
-   content: "";
-   inset: 0;
-   position: absolute
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetailHeader h3 {
+   text-shadow: -2px -2px 0 #0f0f0f, -2px -1px 0 #0f0f0f, -2px 0 0 #0f0f0f, -2px 1px 0 #0f0f0f, -2px 2px 0 #0f0f0f, -1px -2px 0 #0f0f0f, -1px -1px 0 #0f0f0f, -1px 0 0 #0f0f0f, -1px 1px 0 #0f0f0f, -1px 2px 0 #0f0f0f, 0 -2px 0 #0f0f0f, 0 -1px 0 #0f0f0f, 0 0 0 #0f0f0f, 0 1px 0 #0f0f0 … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L60-L67` → after: `L1373-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1373-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1373-L1375) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L60-L67)

```diff
- .GiftOpening .GiftOpeningStage {
-   height: min(80vmin, 31rem);
-   left: 50%;
-   pointer-events: none;
-   position: absolute;
-   top: 52%;
-   transform: translate(-50%, -50%);
-   width: min(62vmin, 24rem)
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetailHeader h3 .svg-inline--fa,
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetailHeader h3.svg-inline--fa {
+   paint-order: stroke fill
```

#### 12. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L70-L74` → after: `L1378-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1378-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1378-L1383) · [Before (L70-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L70-L74)

```diff
- .GiftOpening .GiftOpeningCharacter {
-   inset: 0;
-   opacity: 0;
-   position: absolute;
-   transform-origin: 50% 85%
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetailHeader h3 .svg-inline--fa path:only-of-type,
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetailHeader h3.svg-inline--fa path:only-of-type {
+   stroke: #0f0f0f;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 4px;
+   stroke-linejoin: round
```

#### 13. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L77-L80` → after: `L1386-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1386-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1386-L1406) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L77-L80)

```diff
- .GiftOpening .GiftOpeningCharacter .CharCustomisationPreview,
- .GiftOpening .GiftOpeningCharacter .CharCustomisationPreviewCanvas {
-   height: 100%;
-   outline: none;
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetailStatus {
+   color: #fcd373;
+   flex-wrap: wrap
+ }
+ 
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutStatusText {
+   font-size: .8em;
+   font-weight: 900;
+   letter-spacing: .1em;
+   text-transform: uppercase
+ }
+ 
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutStatusText.Locked {
+   color: #cfcfcf
+ }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L84-L91` → after: `L1410-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1410-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1410-L1413) · [Before (L84-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L84-L91)

```diff
- .GiftOpening .GiftOpeningCharacter .GiftOpeningHead {
-   aspect-ratio: 1;
-   font-size: calc(min(62vmin, 24rem)*.45/1.5);
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 45%
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable td,
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable th {
+   padding: .3em .35em;
+   text-align: center
```

#### 15. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L94-L95` → after: `L1416-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1416-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1416-L1421) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L94-L95)

```diff
- .GiftOpening:not(.GiftOpeningDrawn) .GiftOpeningCharacter .CharCustomisationPreview {
-   visibility: hidden
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable th {
+   color: #a8e08a;
+   font-size: .72em;
+   font-weight: 900;
+   letter-spacing: .1em;
+   text-transform: uppercase
```

#### 16. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L98-L109` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1424-L1425) · [Before (L98-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L98-L109)

```diff
- .GiftOpening .GiftOpeningBadge {
-   align-items: center;
-   background: radial-gradient(closest-side, color-mix(in srgb, var(--gift-tier) 60%, transparent), transparent);
-   color: #fcd373;
-   display: flex;
-   font-size: 1.6rem;
-   height: 3.2rem;
-   justify-content: center;
-   position: absolute;
-   right: 8%;
-   top: 12%;
-   width: 3.2rem
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable thead th {
+   white-space: nowrap
```

#### 17. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L112-L115` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1428-L1430) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L112-L115)

```diff
- .GiftOpening .GiftOpeningBadge img,
- .GiftOpening .GiftOpeningBadge svg {
-   height: 2rem;
-   width: 2rem
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable thead th.Current {
+   background: #4a5410;
+   color: #fcd373
```

#### 18. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L118-L123` → after: `L1433-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1433-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1433-L1434) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L118-L123)

```diff
- .GiftOpening .GiftOpeningBox {
-   bottom: 2%;
-   font-size: min(20vmin, 8rem);
-   left: 50%;
-   position: absolute;
-   transform: translateX(-50%)
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable thead th.Next {
+   color: #36e785
```

#### 19. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L126-L127` → after: `L1437-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1437-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1437-L1438) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L126-L127)

```diff
- .GiftOpening .GiftOpeningBox.GiftOpeningBoxIdle .GiftBoxBody {
-   animation: giftOpeningBob 1.2s ease-in-out infinite
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable tbody tr {
+   border-top: 1px solid #4d6a16
```

#### 20. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L130-L131` → after: `L1441-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1441-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1441-L1442) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L130-L131)

```diff
- .GiftOpening .GiftOpeningBox.GiftOpeningBoxIdle .GiftBoxSeam {
-   animation: giftOpeningSeamBreathe 1.25s ease-in-out infinite
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable tbody th {
+   text-align: left
```

#### 21. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L134-L145` → after: `L1445-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1445-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1445-L1449) · [Before (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L134-L145)

```diff
- .GiftOpening .GiftOpeningBeam {
-   background: linear-gradient(to top, #fff, var(--gift-tier) 25%, transparent);
-   bottom: calc(2% + min(20vmin, 8rem)*.8);
-   filter: blur(.4rem);
-   height: 120%;
-   left: 50%;
-   mix-blend-mode: screen;
-   opacity: 0;
-   position: absolute;
-   transform: translateX(-50%) scaleY(0);
-   transform-origin: 50% 100%;
-   width: calc(min(20vmin, 8rem)*.9)
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable .LoadoutStatUnit {
+   color: #cfcfcf;
+   letter-spacing: 0;
+   margin-left: .25em;
+   text-transform: none
```

#### 22. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L148-L159` → after: `L1452-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1452-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1452-L1454) · [Before (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L148-L159)

```diff
- .GiftOpening .GiftOpeningRing {
-   border: .25rem solid var(--gift-tier);
-   border-radius: 50%;
-   bottom: calc(2% + min(20vmin, 8rem)*.75);
-   box-shadow: 0 0 1rem var(--gift-tier), inset 0 0 1rem var(--gift-tier);
-   height: calc(min(20vmin, 8rem)*1.4);
-   left: 50%;
-   opacity: 0;
-   position: absolute;
-   transform: translate(-50%, -50%) scale(.2);
-   transform-origin: 50% 50%;
-   width: calc(min(20vmin, 8rem)*1.4)
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable td {
+   color: #cfcfcf;
+   white-space: nowrap
```

#### 23. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L162-L168` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1457-L1458) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L162-L168)

```diff
- .GiftOpening .GiftOpeningFx {
-   height: 100%;
-   inset: 0;
-   pointer-events: none;
-   position: absolute;
-   visibility: hidden;
-   width: 100%
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable td.Owned {
+   color: #fff
```

#### 24. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L171-L176` → after: `L1461-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1461-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1461-L1464) · [Before (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L171-L176)

```diff
- .GiftOpening .GiftOpeningFlash {
-   background: #fff;
-   inset: 0;
-   opacity: 0;
-   pointer-events: none;
-   position: absolute
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable td.Current {
+   background: #4a5410;
+   color: #fff;
+   font-weight: 900
```

#### 25. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L179-L184` → after: `L1467-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1467-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1467-L1469) · [Before (L179-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L179-L184)

```diff
- .GiftOpening .GiftOpeningTap {
-   background: transparent;
-   border: none;
-   cursor: pointer;
-   inset: 0;
-   position: absolute
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable td.Next.Gain {
+   color: #36e785;
+   font-weight: 900
```

#### 26. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L187` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1472-L1475) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L187)

```diff
- @media(max-height:520px)and (min-aspect-ratio:4/3) {
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutTierTable .LoadoutGainArrow {
+   font-size: .8em;
+   margin-right: .1em
+ }
```

#### 27. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L189-L192` → after: `L1477-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1477-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1477-L1481) · [Before (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L189-L192)

```diff
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningStage {
-     left: 34%
-   }
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutBuy {
+   display: flex;
+   flex-direction: column;
+   gap: .4em
+ }
```

#### 28. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L194-L196` → after: `L1483-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1483-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1483-L1487) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L194-L196)

```diff
-   .GiftOpening .GiftOpeningBackdrop {
-     background: radial-gradient(circle at 34% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%)
-   }
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutCost {
+   display: flex;
+   flex-wrap: wrap;
+   font-weight: 900;
+   gap: .3em
```

#### 29. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L199` → after: `L1490-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1490-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1490-L1493) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L199)

```diff
- @media(max-aspect-ratio:3/4) {
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardStatus:not(.Refused) {
+   background: #1f2b08;
+   color: #36e785
+ }
```

#### 30. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L201-L204` → after: `L1495-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1495-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1495-L1503) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L201-L204)

```diff
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningStage {
-     top: 44%
-   }
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardStatus .LoadoutRadioBadge {
+   background: #ffb914;
+   border: 1px solid #0f0f0f;
+   color: #0f0f0f;
+   flex-shrink: 0;
+   font-size: .75em;
+   font-weight: 900;
+   letter-spacing: .08em;
+   padding: .05em .4em
```

#### 31. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L207` → after: `L1506-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1506-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1506-L1513) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L207)

```diff
- @media(prefers-reduced-motion:reduce) {
+ .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardStatus:after {
+   animation: LoadoutCaret 1s steps(1) infinite;
+   background: currentColor;
+   content: "";
+   flex-shrink: 0;
+   height: 1em;
+   width: .55em
+ }
```

#### 32. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L209-L213` → after: `L1515-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1515-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1515-L1517) · [Before (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L209-L213)

```diff
-   .GiftOpening .GiftOpeningBox .GiftBoxBody,
-   .GiftOpening .GiftOpeningBox .GiftBoxSeam,
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningRays:after {
-     animation: none !important
+ @media(prefers-reduced-motion:reduce) {
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardStatus:after {
+     animation: none
```

#### 33. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L217` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1521) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L217)

```diff
- @keyframes giftOpeningBob {
+ @keyframes LoadoutCaret {
```

#### 34. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L219` → after: `L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1523) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L219)

```diff
-     transform: translateY(-3px)
+     opacity: 0
```

#### 35. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L223-L225` → after: `L1527-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1527-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1527-L1529) · [Before (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L223-L225)

```diff
- @keyframes giftOpeningSeamBreathe {
-   50% {
-     opacity: .18
+ @media(max-width:900px)and (orientation:landscape) {
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardBody {
+     grid-template-columns: 13em 1fr 17em
```

#### 36. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L229-L231` → after: `L1533-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1533-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1533-L1589) · [Before (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L229-L231)

```diff
- @keyframes giftOpeningRaysTurn {
-   to {
-     rotate: 50deg
+ @media(max-height:560px) {
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardHeader {
+     padding-bottom: .75em;
+     padding-top: .35em
+   }
+ 
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardWallet {
+     font-size: .85em
+   }
+ 
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutKit {
+     gap: .3em;
+     padding: .4em
+   }
+ 
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutKitSlot {
+ ... (41 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L235-L237` → after: `L1593-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1593-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1593-L1676) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L235-L237)

```diff
- @keyframes giftOpeningRaysTurnBack {
-   to {
-     rotate: -100deg
+ @media(max-width:900px)and (orientation:portrait) {
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardWallet {
+     max-width: none
+   }
+ 
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardBody {
+     display: grid;
+     grid-template-columns: minmax(0, 1fr);
+     grid-template-rows: auto minmax(0, 1fr) fit-content(46%)
+   }
+ 
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .BoardDetail {
+     max-height: none
+   }
+ 
+   .ContainmentBoardPanel.ContainmentLoadoutPanel .LoadoutKit {
+ ... (68 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L340-L343` → after: `L1779-L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1779-L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1779-L1789) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L340-L343)

```diff
- .GiftOpening .GiftOpeningTitle {
-   animation: giftOpeningSlideIn .35s ease-out both;
-   font-size: 1.5rem;
-   left: 50%;
+ .ContainmentBoardPanel.ContainmentLocatorPanel {
+   --tile-icon: 4.4em;
+   --detail-icon: 5em;
+   background: #1a2920;
+   font-weight: 800
+ }
+ 
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly {
+   animation: LocatorBuzz 3.2s ease-in-out infinite;
+   height: 1.5em;
+   overflow: hidden;
```

#### 39. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L345-L348` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1791) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L345-L348)

```diff
-   text-align: center;
-   top: max(6vh, 2.5rem);
-   transform: translateX(-50%);
-   width: min(90vw, 30rem)
+   width: 1.5em
```

#### 40. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L351-L353` → after: `L1794-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1794-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1794-L1797) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L351-L353)

```diff
- .GiftOpening .GiftOpeningTitle .GiftOpeningIntroMessage {
-   font-size: 1.2rem;
-   margin-top: .5rem
+ @media(prefers-reduced-motion:reduce) {
+   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly {
+     animation: none
+   }
```

#### 41. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L356-L359` → after: `L1800-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1800-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1800-L1804) · [Before (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L356-L359)

```diff
- .GiftOpening .GiftOpeningTitle .GiftOpeningIntroLevel {
-   color: #fcd373;
-   font-size: 1.1rem;
-   margin-top: .3rem
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly img {
+   animation: LocatorWings .1s steps(2) infinite;
+   display: block;
+   height: 100%;
+   image-rendering: pixelated
```

#### 42. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L362-L368` → after: `L1807-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1807-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1807-L1810) · [Before (L362-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L362-L368)

```diff
- .GiftOpening .GiftOpeningHint {
-   animation: fadeIn .3s ease-out both, giftOpeningPulse 1.25s ease-in-out .3s infinite;
-   bottom: max(10vh, 4rem);
-   font-size: 1.3rem;
-   left: 50%;
-   position: absolute;
-   transform: translateX(-50%)
+ @media(prefers-reduced-motion:reduce) {
+   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly img {
+     animation: none
+   }
```

#### 43. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L371-L380` → after: `L1813-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1813-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1813-L1815) · [Before (L371-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L371-L380)

```diff
- .GiftOpening .GiftOpeningCard {
-   bottom: max(15vh, 6.5rem);
-   left: 50%;
-   opacity: 0;
-   pointer-events: none;
-   position: absolute;
-   text-align: center;
-   transform: translate(-50%, 1.5rem);
-   transition: opacity .3s ease-out, transform .3s ease-out;
-   width: min(90vw, 26rem)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly:first-child {
+   left: 22%;
+   top: 34%
```

#### 44. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L383-L385` → after: `L1818-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1818-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1818-L1822) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L383-L385)

```diff
- .GiftOpening .GiftOpeningCard.GiftOpeningCardShown {
-   opacity: 1;
-   transform: translate(-50%)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly:nth-child(2) {
+   animation-direction: reverse;
+   animation-duration: 4.1s;
+   left: 64%;
+   top: 70%
```

#### 45. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L388-L389` → after: `L1825-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1825-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1825-L1829) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L388-L389)

```diff
- .GiftOpening .GiftOpeningCard .GiftOpeningItem {
-   font-size: 1.7rem
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly:nth-child(3) {
+   animation-delay: -1.3s;
+   animation-duration: 2.7s;
+   left: 41%;
+   top: 84%
```

#### 46. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L392-L394` → after: `L1832-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1832-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1832-L1837) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L392-L394)

```diff
- .GiftOpening .GiftOpeningCard .GiftOpeningCardMessage {
-   font-size: 1.2rem;
-   margin-top: .4rem
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly:nth-child(4) {
+   animation-delay: -2.2s;
+   animation-direction: reverse;
+   animation-duration: 3.7s;
+   left: 78%;
+   top: 26%
```

#### 47. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L397-L400` → after: `L1840-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1840-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1840-L1844) · [Before (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L397-L400)

```diff
- .GiftOpening .GiftOpeningCard .GiftOpeningFrom {
-   color: #cfcfcf;
-   font-size: 1.1rem;
-   margin-top: .3rem
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDecor .LocatorFly:nth-child(5) {
+   animation-delay: -.6s;
+   animation-duration: 5s;
+   left: 9%;
+   top: 62%
```

#### 48. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L403-L409` → after: `L1847-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1847-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1847-L1850) · [Before (L403-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L403-L409)

```diff
- .GiftOpening .GiftOpeningSkip {
-   font-size: 1.1rem;
-   min-height: 44px;
-   min-width: 44px;
-   position: absolute;
-   right: max(2vw, .75rem);
-   top: max(2vh, .75rem)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardHeader {
+   background: repeating-linear-gradient(90deg, #51256a 0 2.4em, #0b4b0f 2.4em 4.8em);
+   border-bottom: none;
+   z-index: 2
```

#### 49. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L412-L421` → after: `L1853-L1858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1853-L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1853-L1858) · [Before (L412-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L412-L421)

```diff
- .GiftOpening .GiftOpeningButtons {
-   grid-gap: 1rem;
-   animation: giftOpeningSlideIn .3s ease-out both;
-   bottom: max(5vh, 1.5rem);
-   display: grid;
-   gap: 1rem;
-   grid-auto-columns: minmax(9rem, 1fr);
-   grid-auto-flow: column;
-   left: 50%;
-   max-width: calc(100vw - 2rem);
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardHeader:after {
+   background: radial-gradient(circle at 1.2em 0, #51256a .9em, transparent .95em) 0 0/4.8em .9em repeat-x, radial-gradient(circle at 3.6em 0, #0b4b0f .9em, transparent .95em) 0 0/4.8em .9em repeat-x;
+   content: "";
+   height: .9em;
+   left: 0;
+   pointer-events: none;
```

#### 50. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L423-L424` → after: `L1860-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1860-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1860-L1861) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L423-L424)

```diff
-   transform: translateX(-50%);
-   width: max-content
+   right: 0;
+   top: 100%
```

#### 51. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L427-L428` → after: `L1864-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1864-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1864-L1865) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L427-L428)

```diff
- .GiftOpening .GiftOpeningButtons .GiftOpeningButton {
-   font-size: 1.4rem
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardChip {
+   background: #131815
```

#### 52. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L431-L457` → after: `L1868-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1868-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1868-L1870) · [Before (L431-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L431-L457)

```diff
- @media(max-height:520px)and (min-aspect-ratio:4/3) {
- 
-   .GiftOpening .GiftOpeningButtons,
-   .GiftOpening .GiftOpeningCard,
-   .GiftOpening .GiftOpeningHint,
-   .GiftOpening .GiftOpeningTitle {
-     left: 72%
-   }
- 
-   .GiftOpening .GiftOpeningHint {
-     bottom: 18%
-   }
- 
-   .GiftOpening .GiftOpeningTitle {
-     top: 30%;
-     width: min(44vw, 24rem)
- ... (11 more removed lines; see GitHub link above)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles {
+   gap: 1.8em .7em;
+   padding: 2.5em .7em .7em
```

#### 53. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L460-L463` → after: `L1873-L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1873-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1873-L1878) · [Before (L460-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L460-L463)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .GiftOpening .GiftOpeningHint {
-     animation: none
-   }
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag {
+   --tentacle-pixel: 0.22em;
+   background: #aebf84;
+   color: #0e230f;
+   isolation: isolate;
+   overflow: visible
```

#### 54. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L466-L470` → after: `L1881-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1881-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1881-L1889) · [Before (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L466-L470)

```diff
- @keyframes giftOpeningSlideIn {
-   0% {
-     opacity: 0;
-     translate: 0 .75rem
-   }
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag:before {
+   background: radial-gradient(circle at 50% calc(100% - .3em), #1a2920 .14em, #0f0f0f .16em, #0f0f0f .2em, transparent .22em), linear-gradient(#c18b57, #c18b57) 50% 0/.12em calc(100% - .45em) no-repeat;
+   bottom: calc(100% - .75em);
+   content: "";
+   height: 1.85em;
+   left: 50%;
+   margin-left: -.25em;
+   position: absolute;
+   width: .5em
```

#### 55. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L473-L475` → after: `L1892-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1892-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1892-L1894) · [Before (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L473-L475)

```diff
- @keyframes giftOpeningPulse {
-   50% {
-     opacity: .55
+ @media(hover:hover) {
+   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag:hover {
+     background: #c3cea5
```

#### 56. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L479-L496` → after: `L1898-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1898-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1898-L1899) · [Before (L479-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L479-L496)

```diff
- .GiftBox {
-   --gift-paper: #e63946;
-   --gift-ribbon: #ffd166;
-   height: 1.7em;
-   position: relative;
-   width: 1.7em
- }
- 
- .GiftBox .GiftBoxPlinth {
-   background: radial-gradient(closest-side, color-mix(in srgb, var(--gift-tier) 75%, #fff), color-mix(in srgb, var(--gift-tier) 35%, transparent) 60%, transparent);
-   border-radius: 50%;
-   bottom: .05em;
-   height: .42em;
-   left: 50%;
-   opacity: .85;
-   position: absolute;
- ... (2 more removed lines; see GitHub link above)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag.pad-focused {
+   background: #c3cea5
```

#### 57. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L499-L506` → after: `L1902-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1902-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1902-L1905) · [Before (L499-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L499-L506)

```diff
- .GiftBox .GiftBoxBody {
-   align-items: center;
-   display: flex;
-   inset: 0;
-   justify-content: center;
-   perspective: 9em;
-   position: absolute;
-   transform-origin: 50% 85%
+ @media(hover:none) {
+   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag:active {
+     background: #c3cea5
+   }
```

#### 58. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L509-L514` → after: `L1908-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1908-L1909) · [Before (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L509-L514)

```diff
- .GiftBox .GiftBoxCube {
-   height: 1em;
-   position: relative;
-   transform: rotateX(-22deg) rotateY(-38deg);
-   transform-style: preserve-3d;
-   width: 1em
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag.Selected.Armed {
+   outline-offset: calc(var(--tentacle-pixel)*-5)
```

#### 59. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L517-L520` → after: `L1912-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1912-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1912-L1919) · [Before (L517-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L517-L520)

```diff
- .GiftBox .GiftBoxFace {
-   backface-visibility: hidden;
-   background: var(--gift-paper);
-   overflow: hidden;
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag.Armed:after {
+   animation: LocatorWrithe .8s steps(1) infinite;
+   border: calc(var(--tentacle-pixel)*8) solid transparent;
+   border-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAA7UlEQVR4nNVWAQrDMAjMx2Qf2QMGfcCgf9gD9oFC/tF/bciacnFe3JYSmCApGr2oiTaljeR0fiAzGZLV070qmK/3iplMgK3e7q2cT5fbbli+dUW2Tqwe7XaQAoBpsafNy+oCstRUPm0EuqEKMb0MdFWgAubpsS4UAF … [truncated]
+   content: "";
+   image-rendering: pixelated;
+   inset: calc(var(--tentacle-pixel)*-3);
+   pointer-events: none;
```

#### 60. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L524-L533` → after: `L1923-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1923-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1923-L1926) · [Before (L524-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L524-L533)

```diff
- .GiftBox .GiftBoxFace:after {
-   background: var(--gift-ribbon);
-   bottom: 0;
-   box-shadow: 0 0 .03em rgba(0, 0, 0, .35);
-   content: "";
-   left: 50%;
-   position: absolute;
-   top: 0;
-   transform: translateX(-50%);
-   width: .16em
+ @media(prefers-reduced-motion:reduce) {
+   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag.Armed:after {
+     animation: none
+   }
```

#### 61. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L536-L541` → after: `L1929-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1929-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1929-L1932) · [Before (L536-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L536-L541)

```diff
- .GiftBox .GiftBoxFront,
- .GiftBox .GiftBoxSide {
-   height: .8em;
-   left: 0;
-   top: .2em;
-   width: 1em
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag .BoardChip {
+   background: none;
+   border: none;
+   color: #0e230f
```

#### 62. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L544-L545` → after: `L1935-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1935-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1935-L1936) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L544-L545)

```diff
- .GiftBox .GiftBoxFront {
-   transform: translateZ(.5em)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag .BoardChip.Short {
+   color: #cc1414
```

#### 63. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L548-L550` → after: `L1939-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1939-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1939-L1941) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L548-L550)

```diff
- .GiftBox .GiftBoxSide {
-   filter: brightness(.75);
-   transform: rotateY(90deg) translateZ(.5em)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardBadge.Armed {
+   background: #1dd06d;
+   color: #0f0f0f
```

#### 64. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L553-L557` → after: `L1944-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1944-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1944-L1946) · [Before (L553-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L553-L557)

```diff
- .GiftBox .GiftBoxLid {
-   inset: 0;
-   position: absolute;
-   transform: translateY(-.36em);
-   transform-style: preserve-3d
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardDetail {
+   background: #161f19;
+   padding-top: 1.2em
```

#### 65. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L560-L566` → after: `L1949-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1949-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1949-L1957) · [Before (L560-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L560-L566)

```diff
- .GiftBox .GiftBoxLidFront,
- .GiftBox .GiftBoxLidSide {
-   filter: brightness(1.05);
-   height: .26em;
-   left: -.05em;
-   top: .37em;
-   width: 1.1em
+ .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel {
+   background: #aebf84;
+   border: 1px solid #0f0f0f;
+   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+   color: #0e230f;
+   display: flex;
+   flex-direction: column;
+   gap: .7em;
+   padding: .9em
```

#### 66. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L569-L570` → after: `L1960-L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1960-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1960-L1962) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L569-L570)

```diff
- .GiftBox .GiftBoxLidFront {
-   transform: translateZ(.55em)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel.Armed {
+   outline: 3px solid #1dd06d;
+   outline-offset: -1px
```

#### 67. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L573-L575` → after: `L1965-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1965-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1965-L1969) · [Before (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L573-L575)

```diff
- .GiftBox .GiftBoxLidSide {
-   filter: brightness(.8);
-   transform: rotateY(90deg) translateZ(.55em)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel .BoardDetailIcon {
+   background: #96a873;
+   border: 1px solid #0f0f0f;
+   box-sizing: border-box;
+   padding: .2em
```

#### 68. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L578-L584` → after: `L1972-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1972-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1972-L1973) · [Before (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L578-L584)

```diff
- .GiftBox .GiftBoxLidTop {
-   filter: brightness(1.15);
-   height: 1.1em;
-   left: -.05em;
-   top: -.05em;
-   transform: rotateX(90deg) translateZ(.13em);
-   width: 1.1em
+ .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel .BoardDescription {
+   color: #0e230f
```

#### 69. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L587-L595` → after: `L1976-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1976-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1976-L1978) · [Before (L587-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L587-L595)

```diff
- .GiftBox .GiftBoxLidTop:before {
-   background: var(--gift-ribbon);
-   content: "";
-   height: .16em;
-   left: 0;
-   position: absolute;
-   right: 0;
-   top: 50%;
-   transform: translateY(-50%)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel .LocatorUsage {
+   border-top: 2px dashed #6e8155;
+   padding-top: .6em
```

#### 70. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L598-L604` → after: `L1981-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1981-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1981-L1984) · [Before (L598-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L598-L604)

```diff
- .GiftBox .GiftBoxBow {
-   height: .4em;
-   left: 50%;
-   position: absolute;
-   top: 50%;
-   transform: translate(-50%, -50%) translateY(-.28em) rotateY(38deg);
-   width: .7em
+ .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel .LocatorAttuned {
+   color: #cc1414;
+   font-size: .9em;
+   font-weight: 900
```

#### 71. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L607-L614` → after: `L1987-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1987-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1987-L1990) · [Before (L607-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L607-L614)

```diff
- .GiftBox .GiftBoxBow .GiftBoxBowLoop {
-   border: .07em solid var(--gift-ribbon);
-   border-radius: 50% 50% 45% 45%;
-   box-sizing: border-box;
-   height: .26em;
-   position: absolute;
-   top: .04em;
-   width: .34em
+ .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorBuy {
+   display: flex;
+   flex-direction: column;
+   gap: .4em
```

#### 72. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L617-L619` → after: `L1993-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1993-L1994) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L617-L619)

```diff
- .GiftBox .GiftBoxBow .GiftBoxBowLeft {
-   left: .02em;
-   transform: rotate(-22deg)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorBuy .BoardChip {
+   align-self: flex-start
```

#### 73. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L622-L624` → after: `L1997-L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L1997-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L1997-L1999) · [Before (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L622-L624)

```diff
- .GiftBox .GiftBoxBow .GiftBoxBowRight {
-   right: .02em;
-   transform: rotate(22deg)
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardStatus:not(.Refused) {
+   background: #161f19;
+   color: #22ff2c
```

#### 74. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L627-L635` → after: `L2002-L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2002-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2002-L2011) · [Before (L627-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L627-L635)

```diff
- .GiftBox .GiftBoxBow .GiftBoxBowKnot {
-   background: var(--gift-ribbon);
-   filter: brightness(.9);
-   height: .13em;
-   left: 50%;
-   position: absolute;
-   top: .13em;
-   transform: translateX(-50%);
-   width: .13em
+ .ContainmentBoardPanel.ContainmentLocatorPanel .BoardStatus .LocatorKeeperBadge {
+   background: #1dd06d;
+   border: 1px solid #0f0f0f;
+   color: #0f0f0f;
+   flex-shrink: 0;
+   font-size: .75em;
+   font-weight: 900;
+   letter-spacing: .08em;
+   padding: .05em .4em;
+   text-transform: uppercase
```

#### 75. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L638-L651` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2014) · [Before (L638-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L638-L651)

```diff
- .GiftBox .GiftBoxSeam {
-   background: radial-gradient(closest-side, #fff, var(--gift-tier) 45%, transparent);
-   border-radius: 50%;
-   filter: blur(.02em);
-   height: .22em;
-   left: 50%;
-   mix-blend-mode: screen;
-   opacity: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 47%;
-   transform: translate(-50%, -50%);
-   width: 1.4em
- }
+ @keyframes LocatorBuzz {
```

#### 76. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L653-L664` → after: `L2016-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2016-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2016-L2019) · [Before (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L653-L664)

```diff
- .GiftBox .GiftBoxPrint {
-   color: #fff;
-   font-size: .22em;
-   left: 0;
-   letter-spacing: .2em;
-   position: absolute;
-   right: 0;
-   text-align: center;
-   top: 50%;
-   transform: translateY(-50%);
-   z-index: 1
- }
+   0%,
+   to {
+     transform: translate(0)
+   }
```

#### 77. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L666-L676` → after: `L2021-L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2021-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2021-L2023) · [Before (L666-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L666-L676)

```diff
- .GiftBox .GiftBoxCracks {
-   fill: none;
-   stroke: rgba(20, 12, 6, .85);
-   stroke-width: 3;
-   height: 100%;
-   inset: 0;
-   opacity: 0;
-   position: absolute;
-   width: 100%;
-   z-index: 1
- }
+   20% {
+     transform: translate(2.6em, -1.3em)
+   }
```

#### 78. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L678-L681` → after: `L2025-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2025-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2025-L2027) · [Before (L678-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L678-L681)

```diff
- .GiftBoxWrap_classic {
-   --gift-paper: repeating-linear-gradient(45deg, #e63946 0 0.1em, #fff4f0 0.1em 0.2em);
-   --gift-ribbon: #ffd166
- }
+   35% {
+     transform: translate(1.9em, -2.9em)
+   }
```

#### 79. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L683-L686` → after: `L2029-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2029-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2029-L2031) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L683-L686)

```diff
- .GiftBoxWrap_blocks {
-   --gift-paper: radial-gradient(#6d4426 18%, transparent 20%) 0 0 /0.2em 0.2em, linear-gradient(#6abe30 0 24%, #8a5a33 24%);
-   --gift-ribbon: #7ff3f0
- }
+   55% {
+     transform: translate(-1.6em, -1.1em)
+   }
```

#### 80. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L688-L692` → after: `L2033-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2033-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2033-L2035) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L688-L692)

```diff
- .GiftBoxWrap_blocks .GiftBoxLidFront,
- .GiftBoxWrap_blocks .GiftBoxLidSide,
- .GiftBoxWrap_blocks .GiftBoxLidTop {
-   --gift-paper: radial-gradient(#4f9a20 20%, transparent 22%) 0 0 /0.18em 0.18em, #6abe30
- }
+   75% {
+     transform: translate(-.4em, 1.2em)
+   }
```

#### 81. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L694-L696` → after: `L2037-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2037-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2037-L2039) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L694-L696)

```diff
- .GiftBoxWrap_gems {
-   --gift-paper: linear-gradient(45deg, #7b3fb5 25%, transparent 25% 75%, #7b3fb5 75%) 0 0 /0.25em 0.25em, linear-gradient(-45deg, #7b3fb5 25%, transparent 25% 75%, #7b3fb5 75%) 0 0 /0.25em 0.25em, #4a1f73;
-   --gift-ribbon: #ff7ad9
+   90% {
+     transform: translate(.9em, .3em)
+   }
```

#### 82. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L699-L701` → after: `L2042-L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2042-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2042-L2045) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L699-L701)

```diff
- .GiftBoxWrap_stars {
-   --gift-paper: radial-gradient(circle at 20% 30%, #fff 0.015em, transparent 0.025em) 0 0 /0.33em 0.33em, radial-gradient(circle at 70% 70%, #fff6b0 0.02em, transparent 0.03em) 0 0 /0.45em 0.45em, linear-gradient(#141a45, #2b2f7a);
-   --gift-ribbon: #d9e2ff
+ @keyframes LocatorWings {
+   to {
+     transform: translateX(-100%)
+   }
```

#### 83. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L704-L706` → after: `L2048-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2048-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2048-L2051) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L704-L706)

```diff
- .GiftBoxWrap_legend {
-   --gift-paper: linear-gradient(135deg, #ffe08a, #f5b700 30%, #fff3c4 50%, #e09b00 70%, #ffd75e);
-   --gift-ribbon: linear-gradient(90deg, #ff5d8f, #ffc83d, #7cf29a, #5ab8ff, #b673ff)
+ @keyframes LocatorWrithe {
+   50% {
+     border-image-source: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAA7ElEQVR4nL1ViwkDMQjNYtJFOkAhAxS6QwfoAgfZ4/ZqESK8eCZ615CAXH6+p8bTlAKDbvcvSkTHBcL16/lpRBOGDNBAuM6PdyOa0DLABGdlnuM31zlL2fZmX4ucHUiEQDZ1GBLc4y8TCZkV1i6BWGG6C … [truncated]
+   }
```

#### 84. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L709-L711` → after: `L2054-L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2054-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2054-L2058) · [Before (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L709-L711)

```diff
- .GiftBoxWrap_legend .GiftBoxBow .GiftBoxBowLoop {
-   border-color: #ff5d8f
- }
+ @media(max-height:560px) {
+   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles {
+     gap: 1.55em .45em;
+     padding: 2.3em .45em .45em
+   }
```

#### 85. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L713-L716` → after: `L2060-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2060-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2060-L2062) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L713-L716)

```diff
- .GiftBoxWrap_sweater {
-   --gift-paper: repeating-linear-gradient(90deg, transparent 0 0.06em, rgba(0, 0, 0, .08) 0.06em 0.07em), linear-gradient(#c1121f 0 30%, #fff 30% 36%, #2d6a4f 36% 64%, #fff 64% 70%, #c1121f 70%);
-   --gift-ribbon: #f8f9fa
- }
+   .ContainmentBoardPanel.ContainmentLocatorPanel .BoardTiles .BoardTile.LocatorTag {
+     --tentacle-pixel: 0.14em
+   }
```

#### 86. `bundles/bloxd.io/chunks/css/243.css` (Changed code · before: `L718-L720` → after: `L2064-L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-33e7f05d366a3822dd0dcdccc99bf1c5e7da078e7a3f7a8b08a84c8d8394f858) · [After (L2064-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/243.css#L2064-L2067) · [Before (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/243.css#L718-L720)

```diff
- .GiftBoxWrap_festive {
-   --gift-paper: radial-gradient(circle, #2fa155 20%, transparent 22%) 0 0 /0.2em 0.2em, #1f7a3a;
-   --gift-ribbon: #e63946
+   .ContainmentBoardPanel.ContainmentLocatorPanel .LocatorLabel {
+     gap: .45em;
+     padding: .7em
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/246.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/246.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdb)

#### 1. `bundles/bloxd.io/chunks/css/246.css` (Changed code · before: `L100-L107` → after: `L340-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdbR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdb) · [After (L340-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/246.css#L340-L473) · [Before (L100-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/246.css#L100-L107)

```diff
- @keyframes loginResumeHighlight {
- 
-   0%,
-   to {
-     filter: none;
-     transform: scale(1)
-   }
- 
+ .GiftOpening .GiftOpeningTitle {
+   animation: giftOpeningSlideIn .35s ease-out both;
+   font-size: 1.5rem;
+   left: 50%;
+   position: absolute;
+   text-align: center;
+   top: max(6vh, 2.5rem);
+   transform: translateX(-50%);
+   width: min(90vw, 30rem)
+ }
+ 
+ .GiftOpening .GiftOpeningTitle .GiftOpeningIntroMessage {
+   font-size: 1.2rem;
+   margin-top: .5rem
+ }
+ 
+ ... (118 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/246.css` (Changed code · before: `L109-L157` → after: `L475-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdbR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdb) · [After (L475-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/246.css#L475-L499) · [Before (L109-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/246.css#L109-L157)

```diff
-     filter: drop-shadow(0 0 .8rem rgba(252, 211, 115, .9));
-     transform: scale(1.08)
-   }
- }
- 
- .NewPlayerDealClock {
-   align-items: center;
-   background-color: #1a1f2e;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   color: #fff;
-   display: inline-flex;
-   font-size: 1rem;
-   font-weight: 900;
-   gap: .4rem;
-   padding: .15rem .6rem;
- ... (33 more removed lines; see GitHub link above)
+     opacity: .55
+   }
+ }
+ 
+ .GiftBox {
+   --gift-paper: #e63946;
+   --gift-ribbon: #ffd166;
+   height: 1.7em;
+   position: relative;
+   width: 1.7em
+ }
+ 
+ .GiftBox .GiftBoxPlinth {
+   background: radial-gradient(closest-side, color-mix(in srgb, var(--gift-tier) 75%, #fff), color-mix(in srgb, var(--gift-tier) 35%, transparent) 60%, transparent);
+   border-radius: 50%;
+   bottom: .05em;
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/246.css` (Changed code · before: `L160-L161` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdbR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdb) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/246.css#L502) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/246.css#L160-L161)

```diff
-   flex: 0 0 7rem;
-   height: 5.2rem;
+   inset: 0;
```

#### 4. `bundles/bloxd.io/chunks/css/246.css` (Changed code · before: `L163-L200` → after: `L504-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdbR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdb) · [After (L504-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/246.css#L504-L653) · [Before (L163-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/246.css#L163-L200)

```diff
-   position: relative
- }
- 
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt img {
-   max-height: 100%;
-   max-width: 100%;
-   object-fit: contain
- }
- 
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt .NewPlayerDealTag {
-   background-color: #ffb914;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
-   color: #1a1f2e;
-   font-size: 1rem;
- ... (22 more removed lines; see GitHub link above)
+   perspective: 9em;
+   position: absolute;
+   transform-origin: 50% 85%
+ }
+ 
+ .GiftBox .GiftBoxCube {
+   height: 1em;
+   position: relative;
+   transform: rotateX(-22deg) rotateY(-38deg);
+   transform-style: preserve-3d;
+   width: 1em
+ }
+ 
+ .GiftBox .GiftBoxFace {
+   backface-visibility: hidden;
+   background: var(--gift-paper);
+ ... (134 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/246.css` (Changed code · before: `L202-L226` → after: `L655-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdbR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdb) · [After (L655-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/246.css#L655-L659) · [Before (L202-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/246.css#L202-L226)

```diff
-   font-size: 1.8rem;
-   font-weight: 900;
-   text-shadow: -1px -1px 0 #1a1f2e, -1px 0 0 #1a1f2e, -1px 1px 0 #1a1f2e, 0 -1px 0 #1a1f2e, 0 0 0 #1a1f2e, 0 1px 0 #1a1f2e, 1px -1px 0 #1a1f2e, 1px 0 0 #1a1f2e, 1px 1px 0 #1a1f2e
- }
- 
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount .svg-inline--fa,
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount .svg-inline--fa path:only-of-type,
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount.svg-inline--fa path:only-of-type {
-   stroke: #1a1f2e;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
- ... (9 more removed lines; see GitHub link above)
+   font-size: .22em;
+   left: 0;
+   letter-spacing: .2em;
+   position: absolute;
+   right: 0;
```

#### 6. `bundles/bloxd.io/chunks/css/246.css` (Changed code · before: `L228-L717` → after: `L661-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdbR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4e7381724fe01ae2d26ec9dcd26028b072465c3d7ee670009f22bf4ed038acdb) · [After (L661-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/246.css#L661-L721) · [Before (L228-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/246.css#L228-L717)

```diff
-   text-shadow: none
- }
- 
- .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealBuy {
-   font-size: 1.15rem;
-   font-weight: 800
- }
- 
- @media(pointer:coarse) {
-   .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealBuy {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- ... (474 more removed lines; see GitHub link above)
+   top: 50%;
+   transform: translateY(-50%);
+   z-index: 1
+ }
+ 
+ .GiftBox .GiftBoxCracks {
+   fill: none;
+   stroke: rgba(20, 12, 6, .85);
+   stroke-width: 3;
+   height: 100%;
+   inset: 0;
+   opacity: 0;
+   position: absolute;
+   width: 100%;
+   z-index: 1
+ }
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/248.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/248.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1f70f0aeb811c8b3cd34bd5562e8807e92a535976cca6a6bbd94215767aa3938)

#### 1. `bundles/bloxd.io/chunks/css/248.css` (Changed code · before: `L1-L8` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1f70f0aeb811c8b3cd34bd5562e8807e92a535976cca6a6bbd94215767aa3938R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1f70f0aeb811c8b3cd34bd5562e8807e92a535976cca6a6bbd94215767aa3938) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/248.css#L1-L2) · [Before (L1-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/248.css#L1-L8)

```diff
- .ProfileCardAchievements {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .4);
-   display: flex;
-   gap: .5rem;
-   margin: .4rem .9rem 0;
-   min-width: 0;
-   padding: .3rem .5rem
+ .MobPreview {
+   position: relative
```

#### 2. `bundles/bloxd.io/chunks/css/248.css` (Changed code · before: `L11-L16` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1f70f0aeb811c8b3cd34bd5562e8807e92a535976cca6a6bbd94215767aa3938R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1f70f0aeb811c8b3cd34bd5562e8807e92a535976cca6a6bbd94215767aa3938) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/248.css#L5-L10) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/248.css#L11-L16)

```diff
- .ProfileCardAchievements .ProfileCardAchievementsLevel {
-   align-items: center;
-   display: inline-flex;
-   flex-shrink: 0;
-   font-size: .85rem;
-   gap: .3rem
+ .MobPreview .MobPreviewCanvas {
+   height: 100%;
+   inset: 0;
+   outline: none;
+   position: absolute;
+   width: 100%
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/249.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/249.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3bfe8ab76469aac0e0ac2a6d3c54ea4ea8f6f8dc68ac6bdcea5b3862c6ac763f)

#### 1. `bundles/bloxd.io/chunks/css/249.css` (Changed code · before: `L268-L283` → after: `L100-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3bfe8ab76469aac0e0ac2a6d3c54ea4ea8f6f8dc68ac6bdcea5b3862c6ac763fR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3bfe8ab76469aac0e0ac2a6d3c54ea4ea8f6f8dc68ac6bdcea5b3862c6ac763f) · [After (L100-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/249.css#L100-L194) · [Before (L268-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/249.css#L268-L283)

```diff
- .UnlockedAchievementIcon {
-   display: inline-flex
- }
- 
- .AchievementShowcaseBanner {
-   background: linear-gradient(#463bd9, #6d2e91);
-   clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - .9rem), 0 100%);
-   display: flex;
-   gap: .5rem;
-   justify-content: space-around;
-   padding: .8rem .8rem 1.6rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot {
-   align-items: center;
-   display: flex;
+ @keyframes loginResumeHighlight {
+ 
+   0%,
+   to {
+     filter: none;
+     transform: scale(1)
+   }
+ 
+   50% {
+     filter: drop-shadow(0 0 .8rem rgba(252, 211, 115, .9));
+     transform: scale(1.08)
+   }
+ }
+ 
+ .NewPlayerDealClock {
+   align-items: center;
+ ... (79 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/249.css` (Changed code · before: `L285-L295` → after: `L196-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3bfe8ab76469aac0e0ac2a6d3c54ea4ea8f6f8dc68ac6bdcea5b3862c6ac763fR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3bfe8ab76469aac0e0ac2a6d3c54ea4ea8f6f8dc68ac6bdcea5b3862c6ac763f) · [After (L196-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/249.css#L196-L720) · [Before (L285-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/249.css#L285-L295)

```diff
-   font-size: 1.4rem;
-   gap: .35rem;
-   min-width: 0;
-   width: 6.5rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot .AchievementShowcaseSlotTitle {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   display: -webkit-box;
-   font-size: .8rem;
+   gap: .15rem;
+   min-width: 0
+ }
+ 
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount {
+   color: #fff;
+   font-size: 1.8rem;
+   font-weight: 900;
+   text-shadow: -1px -1px 0 #1a1f2e, -1px 0 0 #1a1f2e, -1px 1px 0 #1a1f2e, 0 -1px 0 #1a1f2e, 0 0 0 #1a1f2e, 0 1px 0 #1a1f2e, 1px -1px 0 #1a1f2e, 1px 0 0 #1a1f2e, 1px 1px 0 #1a1f2e
+ }
+ 
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount .svg-inline--fa,
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackText .NewPlayerDealPackAmount.svg-inline--fa {
+   paint-order: stroke fill
+ }
+ 
+ ... (509 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/249.css` (Changed code · before: `L297-L324` → after: `L722-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3bfe8ab76469aac0e0ac2a6d3c54ea4ea8f6f8dc68ac6bdcea5b3862c6ac763fR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3bfe8ab76469aac0e0ac2a6d3c54ea4ea8f6f8dc68ac6bdcea5b3862c6ac763f) · [After (L722-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/249.css#L722-L738) · [Before (L297-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/249.css#L297-L324)

```diff
-   max-width: 100%;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-align: center;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot.Empty:before {
-   border: 2px dashed #838383;
-   box-sizing: border-box;
-   content: "";
-   height: 2.5em;
-   width: 2.5em
- }
- ... (12 more removed lines; see GitHub link above)
+   gap: .4rem 1.2rem;
+   grid-template-columns: auto auto;
+   text-align: left
+ }
+ 
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeRows .PremiumCurrencyAmount {
+   justify-self: end
+ }
+ 
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeWhy {
+   color: #f2f2f2;
+   font-size: 1rem
+ }
+ 
+ .NewPlayerDealGiftNotice .NewPlayerDealGiftNoticeOk {
+   width: 12rem
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/251.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/251.css` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31)

#### 1. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L1-L77` → after: `L1-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L1-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L1-L11) · [Before (L1-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L1-L77)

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
- ... (61 more removed lines; see GitHub link above)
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

#### 2. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L81` → after: `L15-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L15-L30) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L81)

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
+   background: linear-gradient(#463bd9, #6d2e91);
+   clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - .9rem), 0 100%);
+   display: flex;
```

#### 3. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L83-L99` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L32-L37) · [Before (L83-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L83-L99)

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
-   color: #cfcfcf;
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

#### 4. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L102-L212` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L40-L41) · [Before (L102-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L102-L212)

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
- ... (95 more removed lines; see GitHub link above)
+   font-size: 1.4rem;
+   gap: .35rem;
```

#### 5. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L214-L284` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L43-L49) · [Before (L214-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L214-L284)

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

#### 6. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L287-L294` → after: `L52-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L52-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L52-L78) · [Before (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L287-L294)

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
+ .AchievementShowcaseBanner .AchievementShowcaseSlot.Empty:before {
+   border: 2px dashed #838383;
+   box-sizing: border-box;
+   content: "";
+   height: 2.5em;
+   width: 2.5em
+ }
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L405` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L188) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L405)

```diff
-   height: calc(2.5em + 2px);
+   height: 2.5em;
```

#### 8. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L407` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L190) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L407)

```diff
-   width: calc(2.5em + 2px)
+   width: 2.5em
```

#### 9. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L471-L472` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L259) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L471-L472)

```diff
- .AchievementIcon.AchievementIconLocked,
- .AchievementIcon.AchievementIconSilhouette {
+ .AchievementIcon.AchievementIconLocked {
```

#### 10. `bundles/bloxd.io/chunks/css/251.css` (Changed code · before: `L478-L486` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-014431f7a671f8a3ec40f74919d908f585f72f6d99d9ae905c932dc5e477be31) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/251.css#L265) · [Before (L478-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/251.css#L478-L486)

```diff
- .AchievementIcon.AchievementIconLocked .AchievementIconArt {
-   filter: grayscale(1)
- }
- 
- .AchievementIcon.AchievementIconLocked .AchievementIconArt:not(.AchievementIconPixels) {
-   filter: grayscale(1) brightness(1.3)
- }
- 
- .AchievementIcon.AchievementIconSilhouette .AchievementIconArt {
+ .AchievementIcon.AchievementIconLocked .AchievementIconPixels {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/252.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/252.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898f)

#### 1. `bundles/bloxd.io/chunks/css/252.css` (Changed code · before: `L1-L2` → after: `L1-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898f) · [After (L1-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/252.css#L1-L67) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/252.css#L1-L2)

```diff
- .CharCustomisationBody {
-   display: flex;
+ .NotificationToast.AchievementNotificationToast {
+   border-left: .25rem solid var(--achievement-colour)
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
+   font-size: .7em
+ ... (51 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/css/252.css` (Changed code · before: `L4-L31` → after: `L69-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898f) · [After (L69-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/252.css#L69-L329) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/252.css#L4-L31)

```diff
-   height: 100%;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyHeader {
-   align-items: center;
-   background-color: #303a59;
-   color: #ffb914;
-   display: flex;
-   gap: .5rem;
-   padding: .5rem 1rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyHeader .GoldButton {
-   box-shadow: none;
-   color: #fff;
- ... (12 more removed lines; see GitHub link above)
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
+ ... (245 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/css/252.css` (Changed code · before: `L33-L72` → after: `L331-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898fR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898f) · [After (L331-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/252.css#L331-L339) · [Before (L33-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/252.css#L33-L72)

```diff
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper {
-   box-sizing: border-box;
-   display: flex;
-   flex-wrap: wrap;
-   max-height: 100%;
-   overflow-y: auto;
-   padding: 1rem;
-   scrollbar-gutter: stable;
-   width: 46rem
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .EmoteLoadoutSummary {
-   background-color: rgba(57, 73, 128, .3);
- ... (24 more removed lines; see GitHub link above)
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

#### 4. `bundles/bloxd.io/chunks/css/252.css` (Changed code · before: `L74-L103` → after: `L341-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898fR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898f) · [After (L341-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/252.css#L341-L373) · [Before (L74-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/252.css#L74-L103)

```diff
-   padding-bottom: 1rem;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup {
-   background-color: rgba(57, 73, 128, .3);
-   border: .3rem solid #394980;
-   box-sizing: content-box;
-   font-size: .8rem;
-   margin-bottom: .5rem;
-   overflow: hidden;
-   position: relative;
-   width: 100%
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticShopBanner {
- ... (14 more removed lines; see GitHub link above)
+   position: absolute
+ }
+ 
+ .AchievementIcon .AchievementIconArt {
+   aspect-ratio: 1;
+   display: block;
+   height: auto;
+   width: 70%
+ }
+ 
+ .AchievementIcon .AchievementIconVector {
+   overflow: visible;
+   width: 75%
+ }
+ 
+ .AchievementIcon .AchievementIconPixels {
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/css/252.css` (Changed code · before: `L107-L109` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898fR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898f) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/252.css#L377-L379) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/252.css#L107-L109)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticShopBanner .CosmeticShopBannerHeader .svg-inline--fa path:only-of-type,
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticShopBanner .CosmeticShopBannerHeader.svg-inline--fa path:only-of-type {
-   stroke: #303a59;
+ .AchievementIcon .AchievementIconSecretMark .svg-inline--fa path:only-of-type,
+ .AchievementIcon .AchievementIconSecretMark.svg-inline--fa path:only-of-type {
+   stroke: #0f0f0f;
```

#### 6. `bundles/bloxd.io/chunks/css/252.css` (Changed code · before: `L115-L176` → after: `L385-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898fR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898f) · [After (L385-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/252.css#L385-L514) · [Before (L115-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/252.css#L115-L176)

```diff
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerIcon {
-   color: #fff
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticShopBanner .CosmeticShopBannerHeader .CosmeticShopBannerSubtitle {
-   display: none
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticShopBanner .CosmeticShopBannerHeader .CountdownTime {
-   color: #fff
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticShopBanner .CosmeticShopBannerContent {
-   display: none
- }
- 
- ... (46 more removed lines; see GitHub link above)
+ .AchievementIcon .AchievementIconLockBadge {
+   align-items: center;
+   background-color: #303a59;
+   border: 1px solid #0f0f0f;
+   bottom: -.5em;
+   color: #cfcfcf;
+   display: flex;
+   font-size: .4em;
+   height: 2em;
+   justify-content: center;
+   position: absolute;
+   right: -.5em;
+   width: 2em
+ }
+ 
+ .AchievementIcon.AchievementIconLocked {
+ ... (114 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/css/252.css` (Changed code · before: `L178-L885` → after: `L516-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898fR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-2e17fc479778f7061936bab19dfacfae4e871f90c0b53bfcdf7b552d3494898f) · [After (L516-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/252.css#L516-L522) · [Before (L178-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/252.css#L178-L885)

```diff
-   cursor: pointer;
-   transition: transform .15s;
-   width: 33%
- }
- 
- @media(hover:hover) {
-   .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticPackGroupItems .CosmeticColorSwatchCell .CosmeticColorOption:hover {
-     transform: scale(1.1)
-   }
- }
- 
- .CharCustomisationBody .CharCustomisationBodyInner .CharCustomisPartSelectorWrapper .CosmeticPackGroup .CosmeticPackGroupItems .CosmeticColorSwatchCell .CosmeticColorOption.pad-focused {
-   transform: scale(1.1)
- }
- 
- @media(hover:none) {
- ... (692 more removed lines; see GitHub link above)
+   height: .5em;
+   width: .5em
+ }
+ 
+ .AchievementDifficultyPips .AchievementDifficultyPip.Filled {
+   background-color: var(--achievement-colour)
+ }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/css/273.css` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/css/273.css` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130)

#### 1. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L1-L8355` → after: `L1-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L1-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L1-L5) · [Before (L1-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L1-L8355)

```diff
- .SkyblockMapIconSlot {
-   display: contents
- }
- 
- .SkyblockMapIcon {
-   -ms-interpolation-mode: nearest-neighbor;
-   display: block;
-   height: 1.25rem;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   pointer-events: none;
-   width: 1.25rem
- }
- 
- ... (8339 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicListWindow {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   min-height: 0
```

#### 2. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8358-L8359` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L8) · [Before (L8358-L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8358-L8359)

```diff
- .SkyblockTideChartGrid {
-   aspect-ratio: 1;
+ .SchematicList {
```

#### 3. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8361-L8377` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L10-L13) · [Before (L8361-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8361-L8377)

```diff
-   display: grid;
-   grid-template-columns: repeat(5, minmax(0, 1fr));
-   grid-template-rows: repeat(5, minmax(0, 1fr))
- }
- 
- .SkyblockTideChartGrid.Mini {
-   flex: none;
-   gap: 1px;
-   height: 100%
- }
- 
- .SkyblockTideChartGrid.Large {
-   background: rgba(24, 19, 52, .9);
-   border: 2px solid rgba(195, 125, 255, .5);
-   border-radius: 0;
-   gap: .25rem;
- ... (1 more removed lines; see GitHub link above)
+   display: flex;
+   flex-wrap: wrap;
+   justify-content: flex-start;
+   row-gap: .5rem;
```

#### 4. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8381-L8463` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L17-L20) · [Before (L8381-L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8381-L8463)

```diff
- .SkyblockTideChartGrid.Complete .Cell-lit {
-   background: linear-gradient(135deg, #96ffeb, #e4b9ff);
-   box-shadow: inset 0 0 0 1px rgba(236, 232, 255, .6), 0 0 .35rem #3ce1c3, 0 0 .7rem rgba(195, 125, 255, .8)
- }
- 
- .SkyblockTideChartCell {
-   box-sizing: border-box;
-   display: block;
-   position: relative
- }
- 
- .SkyblockTideChartCell.Cell-shore {
-   background: #100d22
- }
- 
- .SkyblockTideChartCell.Cell-water {
- ... (67 more removed lines; see GitHub link above)
+ .SchematicList .NoSchematicsText {
+   color: #cfcfcf;
+   font-size: 1rem;
+   margin: 2rem
```

#### 5. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8565-L8573` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L122-L123) · [Before (L8565-L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8565-L8573)

```diff
- .SkyblockTideChartsChip {
-   align-items: center;
-   background: rgba(42, 31, 92, .92);
-   border: 1px solid rgba(195, 125, 255, .55);
-   border-radius: 0;
-   box-shadow: 0 0 .5rem rgba(195, 125, 255, .4);
-   box-sizing: border-box;
-   color: #ece8ff;
-   cursor: pointer;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer {
+   align-items: stretch;
```

#### 6. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8575-L8620` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L125) · [Before (L8575-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8575-L8620)

```diff
-   flex: none;
-   gap: .35rem;
-   height: 2.5rem;
-   padding: .15rem .4rem .15rem .15rem;
-   pointer-events: auto;
-   position: relative
- }
- 
- .SkyblockTideChartsChip:before {
-   content: "";
-   inset: max(-6px, min(0px, 100% - 32px)) 0 0 0;
-   position: absolute
- }
- 
- @media(hover:hover) {
-   .SkyblockTideChartsChip:hover {
- ... (30 more removed lines; see GitHub link above)
+   flex-direction: column
```

#### 7. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8623` → after: `L128-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L128-L134) · [Before (L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8623)

```diff
- .SkyblockTideChartsPanel {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload {
+   align-items: center;
+   border: 3px solid #303a59;
+   border-radius: 0;
+   border-bottom-left-radius: 0;
+   border-bottom-right-radius: 0;
+   box-sizing: border-box;
```

#### 8. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8642` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L138-L140) · [Before (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8642)

```diff
-   padding: .9rem 1.2rem .3rem
+   height: 10rem;
+   justify-content: center;
+   padding: 2rem 1rem
```

#### 9. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8645-L8647` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L143-L147) · [Before (L8645-L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8645-L8647)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsHeader>div {
-   flex: 1 1;
-   min-width: 0
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon {
+   font-size: 3rem;
+   opacity: .4;
+   text-shadow: 0 0 0 #000;
+   transition: color .2s, opacity .3s
```

#### 10. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8650-L8654` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L150-L152) · [Before (L8650-L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8650-L8654)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsHeader h2 {
-   color: #c37dff;
-   font-size: 1.7rem;
-   margin: 0;
-   text-shadow: 0 0 .6rem rgba(195, 125, 255, .7)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Active {
+   color: #4f94f1;
+   opacity: 1
```

#### 11. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8657-L8658` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L155-L156) · [Before (L8657-L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8657-L8658)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsHeader .ExitButton {
-   flex: none
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Active.TooBig {
+   color: #ff8a80
```

#### 12. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8661-L8665` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L159-L161) · [Before (L8661-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8661-L8665)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsIntro {
-   color: #cfcfcf;
-   font-size: 1.05rem;
-   font-style: italic;
-   margin: .1rem 0 0
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Complete {
+   color: #1dd06d;
+   opacity: 1
```

#### 13. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8668-L8672` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L164-L168) · [Before (L8668-L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8668-L8672)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsTabs {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .4rem;
-   padding: .2rem 1.2rem .4rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadInstructions {
+   font-size: 1.2rem;
+   opacity: .4;
+   text-shadow: 0 0 0 #000;
+   transition: opacity .2s, color .3s
```

#### 14. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8675-L8683` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L171-L172) · [Before (L8675-L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8675-L8683)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsTab {
-   background: rgba(34, 40, 59, .85);
-   border: 2px solid rgba(195, 125, 255, .4);
-   border-radius: 0;
-   color: #ece8ff;
-   cursor: pointer;
-   font-size: 1rem;
-   min-height: 32px;
-   padding: .25rem .7rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadInstructions.Active {
+   opacity: 1
```

#### 15. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8686-L8689` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L175-L177) · [Before (L8686-L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8686-L8689)

```diff
- @media(hover:hover) {
-   .SkyblockTideChartsPanel .SkyblockTideChartsTab:hover {
-     border-color: #c37dff
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadInstructions.Complete {
+   color: #1dd06d;
+   opacity: 1
```

#### 16. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8692-L8693` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L180-L182) · [Before (L8692-L8693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8692-L8693)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsTab.pad-focused {
-   border-color: #c37dff
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload.ActiveDrag .SchematicUploadIcon,
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload.ActiveDrag .SchematicUploadInstructions {
+   opacity: 1
```

#### 17. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8696-L8699` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L185-L188) · [Before (L8696-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8696-L8699)

```diff
- @media(hover:none) {
-   .SkyblockTideChartsPanel .SkyblockTideChartsTab:active {
-     border-color: #c37dff
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUploadButton {
+   border-top-left-radius: 0;
+   border-top-right-radius: 0;
+   box-sizing: border-box
```

#### 18. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8702-L8704` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L191-L192) · [Before (L8702-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8702-L8704)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsTab.Selected {
-   border-color: #3ce1c3;
-   box-shadow: 0 0 .5rem rgba(60, 225, 195, .6)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUploadButton .ButtonBody {
+   padding: 1rem
```

#### 19. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8707-L8708` → after: `L195-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L195-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L195-L200) · [Before (L8707-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8707-L8708)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsTab:focus-visible {
-   outline: 2px solid #ece8ff
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions {
+   align-items: center;
+   display: flex;
+   gap: 1rem;
+   justify-content: space-between;
+   width: 100%
```

#### 20. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8711-L8718` → after: `L203-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L203-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L203-L208) · [Before (L8711-L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8711-L8718)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsBody {
-   grid-gap: 1.2rem;
-   display: grid;
-   gap: 1.2rem;
-   grid-template-columns: minmax(0, 17rem) minmax(0, 1fr);
-   min-height: 0;
-   overflow-y: auto;
-   padding: .4rem 1.2rem 1rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions .NewButton {
+   align-items: center;
+   display: flex;
+   flex-grow: 1;
+   font-size: 1.5rem;
+   justify-content: center
```

#### 21. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8721-L8722` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L211-L212) · [Before (L8721-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8721-L8722)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsMap {
-   width: min(17rem, 52dvh)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .OtherOptions .NewButton .ButtonBody {
+   padding: .8rem
```

#### 22. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8725-L8729` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L215-L216) · [Before (L8725-L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8725-L8729)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsInfo {
-   display: flex;
-   flex-direction: column;
-   gap: .45rem;
-   min-width: 0
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow {
+   width: 100%
```

#### 23. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8732-L8733` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L219-L221) · [Before (L8732-L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8732-L8733)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsInfo h3 {
-   color: #ece8ff;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicName {
+   box-shadow: none;
+   box-sizing: border-box;
```

#### 24. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8735-L8739` → after: `L223-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L223-L227) · [Before (L8735-L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8735-L8739)

```diff
-   margin: 0
- }
- 
- .SkyblockTideChartsPanel .SkyblockTideChartsInfo p {
-   margin: 0
+   height: 3rem;
+   margin-top: .5rem;
+   padding: .5rem;
+   text-align: left;
+   width: 100%
```

#### 25. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8742-L8745` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L230-L231) · [Before (L8742-L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8742-L8745)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsLit {
-   color: #3ce1c3;
-   font-size: 1.3rem;
-   text-shadow: 0 0 .4rem rgba(60, 225, 195, .6)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicName.Error {
+   border: 2px solid #e34f4f
```

#### 26. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8748-L8750` → after: `L234-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L234-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L234-L243) · [Before (L8748-L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8748-L8750)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsPicture {
-   color: #cfcfcf;
-   font-size: 1.15rem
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

#### 27. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8753-L8758` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L246-L247) · [Before (L8753-L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8753-L8758)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsPicture.Revealed {
-   animation: SkyblockTideChartReveal 1.2s ease-out both;
-   color: #ece8ff;
-   font-size: 1.4rem;
-   font-weight: 700;
-   text-shadow: 0 0 .5rem #3ce1c3, 0 0 1rem #c37dff
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicDescription.Hidden {
+   display: none
```

#### 28. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8761-L8764` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L250-L251) · [Before (L8761-L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8761-L8764)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsLegend {
-   color: #cfcfcf;
-   display: flex;
-   flex-wrap: wrap;
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicError {
+   color: #ff8a80;
```

#### 29. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8766-L8769` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L253-L256) · [Before (L8766-L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8766-L8769)

```diff
-   gap: .3rem .9rem;
-   list-style: none;
-   margin: 0;
-   padding: 0
+   font-weight: 700;
+   height: 1rem;
+   margin-top: .1rem;
+   text-shadow: none
```

#### 30. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8772` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L259) · [Before (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8772)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsLegend li {
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer {
```

#### 31. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8775` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L262-L263) · [Before (L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8775)

```diff
-   gap: .35rem
+   margin-left: 1px;
+   margin-top: 1.5rem
```

#### 32. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8778-L8780` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L266-L269) · [Before (L8778-L8780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8778-L8780)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsLegend .SkyblockTideChartCell {
-   height: 1rem;
-   width: 1rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer .SchematicPopupSubtitle {
+   font-size: 1.35rem;
+   margin-left: 1rem;
+   margin-top: 0
```

#### 33. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8783-L8791` → after: `L272-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L272-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L272-L278) · [Before (L8783-L8791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8783-L8791)

```diff
- .SkyblockTideChartsPanel .SkyblockTideChartsFooter {
-   border-top: 1px solid rgba(195, 125, 255, .3);
-   color: #ece8ff;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.05rem;
-   gap: .15rem;
-   margin-top: auto;
-   padding-top: .5rem
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicCheckboxContainer.WarningBorder {
+   border: 1px solid #ffb914;
+   border-top-left-radius: 0;
+   border-top-right-radius: 0;
+   margin-left: -5px;
+   margin-right: -5px;
+   padding: .5rem
```

#### 34. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8794-L8803` → after: `L281-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L281-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L281-L292) · [Before (L8794-L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8794-L8803)

```diff
- @keyframes SkyblockTideChartReveal {
-   0% {
-     opacity: 0;
-     transform: scale(.85)
-   }
- 
-   to {
-     opacity: 1;
-     transform: none
-   }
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

#### 35. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8806-L8809` → after: `L295-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L295-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L295-L301) · [Before (L8806-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8806-L8809)

```diff
- @media(prefers-reduced-motion:reduce) {
-   .SkyblockTideChartsPicture.Revealed {
-     animation-duration: 1ms !important
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons {
+   align-items: center;
+   display: flex;
+   gap: 1rem;
+   justify-content: space-between;
+   margin-top: 3rem;
+   width: 100%
```

#### 36. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8812-L8815` → after: `L304-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L304-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L304-L309) · [Before (L8812-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8812-L8815)

```diff
- @media(max-width:480px) {
-   .SkyblockTideChartsPanel .SkyblockTideChartsBody {
-     grid-template-columns: minmax(0, 1fr)
-   }
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons .NewButton {
+   align-items: center;
+   display: flex;
+   flex-grow: 1;
+   font-size: 1.5rem;
+   justify-content: center
```

#### 37. `bundles/bloxd.io/chunks/css/273.css` (Changed code · before: `L8818-L8844` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3a74044437994552ce2ccd4c5b78cacc944fcc487bd6029f9f461ddfac4ea130) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/css/273.css#L312-L313) · [Before (L8818-L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/css/273.css#L8818-L8844)

```diff
- @media(max-height:650px), (max-width:1000px) {
-   .SkyblockTideChartsChip {
-     height: 3.5rem;
-     justify-content: center;
-     margin: -1rem -.25rem 0;
-     padding: .15rem;
-     width: 3rem
-   }
- 
-   .SkyblockTideChartsChip:before {
-     inset: -1.5rem -.375rem 0
-   }
- 
-   .SkyblockTideChartsChip:after {
-     content: "";
-     inset: -1.5rem -.625rem 100%;
- ... (11 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SaveSchematicWindow .SaveSchematicButtons .NewButton .ButtonBody {
+   padding: .8rem
```
