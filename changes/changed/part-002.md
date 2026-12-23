# Changed — Bundle Modifications Report (Part 002 / 099)

- **Updated at**: `2026-12-24T01:04 JST`
- **Part**: `2 / 99` (**367** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 001](part-001.md) · [Part 003 →](part-003.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/180.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/css/180.css` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31)

#### 69. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L433-L438` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L363-L365) · [Before (L433-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L433-L438)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.1rem;
-   gap: .5rem
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileLeft .PlayerProfileModel.PlayerProfileModelWide {
+   aspect-ratio: 1.2;
+   max-width: 100%
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L441-L446` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L368-L370) · [Before (L441-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L441-L446)

```diff
- .MetaInventoryProfileRow .MetaInventoryProfileRowLink .MetaInventoryProfileRowMore .MetaInventoryProfileRowNew {
-   background: linear-gradient(125deg, #14924c, #1dd06d);
-   font-size: .95rem;
-   font-weight: 700;
-   padding: .05rem .5rem;
-   white-space: nowrap
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileRight {
+   align-self: stretch;
+   max-width: 100%
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L449` → after: `L373-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L373-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L373-L381) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L449)

```diff
- .MetaInventoryGiftPopup {
+ .PlayerProfile.PlayerProfilePortrait .PlayerProfileRight .PlayerProfileGames .PlayerProfileGamesGrid {
+   max-height: -moz-fit-content;
+   max-height: fit-content
+ }
+ 
+ .PlayerProfileLogin.PlayerProfileLoginProminent {
+   --boxEdgeColour: #ffb914;
+   --boxRimColour: #ffb914;
+   box-sizing: border-box;
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L454-L455` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L385-L387) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L454-L455)

```diff
-   min-width: min(80vw, 26rem);
-   white-space: normal
+   max-width: 50rem;
+   padding: 1rem 1.25rem 1.25rem;
+   width: 100%
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L458` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L390) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L458)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupHead {
+ .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginHeadline {
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L467` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L394-L395) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L467)

```diff
-   padding-bottom: .2rem
+   font-weight: 800;
+   gap: .6rem
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L470-L473` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L398-L400) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L470-L473)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupName {
-   align-items: center;
-   display: flex;
-   gap: .5rem
+ .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginHeadline .PlayerProfileLoginHeadlineIcon {
+   color: #ffd572;
+   flex-shrink: 0
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L476-L478` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L403-L405) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L476-L478)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupName .MetaInventoryGiftPopupInput {
-   flex: 1 1;
-   min-width: 0
+ .PlayerProfileLogin.PlayerProfileLoginProminent .PlayerProfileLoginBody {
+   color: #d2d2d2;
+   font-size: 1rem
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L481-L482` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L408-L413) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L481-L482)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupName.MetaInventoryGiftPopupNamePicker {
-   align-items: flex-start
+ .PlayerProfileLogin.PlayerProfileLoginQuiet {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   max-width: 50rem;
+   width: 100%
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L485-L487` → after: `L416-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L416-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L416-L421) · [Before (L485-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L485-L487)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupName .MetaInventoryGiftPopupPicker {
-   flex: 1 1;
-   min-width: 0
+ @media(pointer:coarse) {
+   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L490-L492` → after: `L424-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L424-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L424-L434) · [Before (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L490-L492)

```diff
- .MetaInventoryGiftPopup .MetaInventoryGiftPopupError {
-   color: #f39898;
-   font-size: 1.1rem
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow {
+   align-items: center;
+   box-sizing: border-box;
+   cursor: pointer;
+   display: flex;
+   gap: .85rem;
+   max-width: 50rem;
+   min-height: 3.9rem;
+   padding: 0 .85rem;
+   text-align: left;
+   width: 100%
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L495-L503` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L437-L440) · [Before (L495-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L495-L503)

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
+ @media(hover:hover) {
+   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:hover {
+     --boxBackground: #394980
+   }
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L506-L512` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L443-L444) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L506-L512)

```diff
- .MetaInventoryAddedLine,
- .MetaInventoryOwnedLine {
-   align-items: center;
-   color: #82b3f5;
-   display: flex;
-   font-size: .9rem;
-   gap: .4rem
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow.pad-focused {
+   --boxBackground: #394980
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L515-L518` → after: `L447-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L447-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L447-L450) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L515-L518)

```diff
- .MetaInventoryTutorialText {
-   align-items: flex-start;
-   display: flex;
-   gap: .5rem
+ @media(hover:none) {
+   .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:active {
+     --boxBackground: #394980
+   }
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L521-L523` → after: `L453-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L453-L455) · [Before (L521-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L521-L523)

```diff
- .MetaInventoryTutorialText .ItemsIcon {
-   height: 1.5rem;
-   width: 1.5rem
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: -2px
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L526-L529` → after: `L458-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L458-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L458-L466) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L526-L529)

```diff
- .MetaInventoryTutorialIcon {
-   height: 4rem;
-   margin: 0 auto;
-   width: 4rem
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowIcon {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   flex-shrink: 0;
+   font-size: 1.2rem;
+   height: 2.5rem;
+   justify-content: center;
+   width: 2.5rem
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L532` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L469) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L532)

```diff
- .tooltip-container.TutorialStep {
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText {
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L535-L538` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L473-L474) · [Before (L535-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L535-L538)

```diff
-   font-size: 1rem;
-   gap: .6rem;
-   max-width: 18rem;
-   padding: .6rem .75rem
+   min-width: 0;
+   padding: .7rem 0
```

#### 87. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L541-L542` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L477-L479) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L541-L542)

```diff
- .tooltip-container.TutorialStep .TutorialStepText {
-   text-align: center
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowText .PlayerProfileLoginRowSubtitle {
+   color: #d2d2d2;
+   font-size: .85rem
```

#### 88. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L545-L548` → after: `L482-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L482-L485) · [Before (L545-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L545-L548)

```diff
- .tooltip-container.TutorialStep .TutorialStepText .TutorialStepList {
-   margin: .4rem 0;
-   padding-left: 1.4rem;
-   text-align: left
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow .PlayerProfileLoginRowArrow {
+   color: #d2d2d2;
+   flex-shrink: 0;
+   transition: transform .15s
```

#### 89. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L551-L552` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L488-L489) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L551-L552)

```diff
- .tooltip-container.TutorialStep .TutorialStepText p {
-   margin: 0 0 .4rem
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginRow[aria-expanded=true] .PlayerProfileLoginRowArrow {
+   transform: rotate(180deg)
```

#### 90. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L555-L556` → after: `L492-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L492-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L492-L496) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L555-L556)

```diff
- .tooltip-container.TutorialStep .TutorialStepText p:last-child {
-   margin-bottom: 0
+ .PlayerProfileLogin.PlayerProfileLoginQuiet .PlayerProfileLoginOptions {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   padding: 0 .25rem
```

#### 91. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L559` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L499-L501) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L559)

```diff
- .tooltip-container.TutorialStep .TutorialStepButtons {
+ .PlayerProfileLogin .PlayerProfileLoginSignOut {
+   align-items: center;
+   align-self: center;
```

#### 92. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L565-L577` → after: `L508-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L508-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L508-L513) · [Before (L565-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L565-L577)

```diff
- .tooltip-container.TutorialStep .TutorialStepButtons .TutorialStepButton {
-   font-size: .9rem
- }
- 
- .tooltip-container.TutorialStep .TutorialStepButtons .TutorialStepButton .ButtonBody {
-   padding: .35rem .8rem
- }
- 
- .TutorialCentreBackdrop,
- .TutorialSpotlightBackdrop {
-   background-color: rgba(23, 29, 51, .6);
-   position: fixed;
-   z-index: 3999
+ @media(pointer:coarse) {
+   .PlayerProfileLogin .PlayerProfileLoginSignOut {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
```

#### 93. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L580` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L516) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L580)

```diff
- .TutorialCentreBackdrop {
+ .MetaInventoryItemArt {
```

#### 94. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L583-L591` → after: `L520-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L520-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L520-L1646) · [Before (L583-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L583-L591)

```diff
-   inset: 0;
-   justify-content: center
- }
- 
- .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep {
-   box-sizing: border-box;
-   font-size: 1.3rem;
-   gap: 1rem;
-   max-height: 90vh;
+   flex-shrink: 0;
+   font-size: 2.6rem;
+   height: 4.5rem;
+   justify-content: center;
+   position: relative;
+   width: 4.5rem
+ }
+ 
+ .MetaInventoryItemArt .MetaInventoryItemArtPicture {
+   height: 85%;
+   object-fit: contain;
+   width: 85%
+ }
+ 
+ .MetaInventoryItemArt .SeasonPassRewardIcon {
+   align-items: center;
+ ... (1111 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L594-L595` → after: `L1660-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L1660-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L1660-L2141) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L594-L595)

```diff
-   padding: 1.25rem 1.5rem;
-   width: min(32rem, 90vw)
+   overscroll-behavior: contain;
+   white-space: normal
+ }
+ 
+ .MatchHistoryOverlay .MatchHistoryOverlayList[hidden] {
+   display: none
+ }
+ 
+ .MatchHistoryOverlay .MatchHistoryOverlayList,
+ .MatchListPaged {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
+ }
+ 
+ .MatchListPaged .MatchHistoryShowMore {
+ ... (466 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L598` → after: `L2144-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R2144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L2144-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L2144-L2145) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L598)

```diff
- .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep .TutorialStepButtons .TutorialStepButton {
+ .SavedMatchRow .SavedMatchRowPlay {
+   color: #ffce5b;
```

#### 97. `bundles/preprod.bloxd.io/chunks/css/180.css` (Changed code · before: `L602-L603` → after: `L2149-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7844a6c17abe116893fe9f81f42c7f00758a476ada84d7165e2f8b1d6c05ac31) · [After (L2149-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/180.css#L2149-L2430) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/180.css#L602-L603)

```diff
- .TutorialCentreBackdrop .tooltip-container.TutorialStep.TutorialCentreStep .TutorialStepButtons .TutorialStepButton .ButtonBody {
-   padding: .5rem 1.2rem
+ .SavedMatchRow .SavedMatchRowRemove {
+   flex: none
+ }
+ 
+ @media(pointer:coarse) {
+   .SavedMatchRow .SavedMatchRowRemove {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ 
+ .PotgTerm {
+   background: none;
+   border: none;
+   box-sizing: content-box;
+ ... (266 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/181.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/181.css` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0)

#### 1. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L1` → after: `L1-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L1-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L1-L137) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L1)

```diff
- .MemberCoresPage {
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
+ ... (121 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L14` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L150) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L14)

```diff
- .MemberCoresPage .MemberCoresPageBackground {
+ .MetaInventoryPage .MetaInventoryPageBackground {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L23` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L159) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L23)

```diff
- .MemberCoresPage .MemberCoresPageBackground .MemberCoresPageBackgroundTexture {
+ .MetaInventoryPage .MetaInventoryPageBackground .MetaInventoryPageBackgroundTexture {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L36` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L172) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L36)

```diff
- .MemberCoresPage .MemberCoresPageHeader {
+ .MetaInventoryPage .MetaInventoryPageHeader {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L42` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L178) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L42)

```diff
- .MemberCoresPage .MemberCoresPageHeader .BackButton {
+ .MetaInventoryPage .MetaInventoryPageHeader .BackButton {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L49` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L185) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L49)

```diff
-   .MemberCoresPage .MemberCoresPageHeader .BackButton:before {
+   .MetaInventoryPage .MetaInventoryPageHeader .BackButton:before {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L56-L89` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L192) · [Before (L56-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L56-L89)

```diff
- .MemberCoresPage .MemberCoresButton {
-   align-items: center;
-   display: flex;
-   font-size: max(1rem, 12px);
-   justify-content: center
- }
- 
- @media(pointer:coarse) {
-   .MemberCoresPage .MemberCoresButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- .MemberCoresPage .MemberCoresButton.MemberCoresReturnToJoin {
- ... (18 more removed lines; see GitHub link above)
+ .MetaInventoryPage .MetaInventoryPageBody {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L99` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L202) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L99)

```diff
-   .MemberCoresPage .MemberCoresPageBody {
+   .MetaInventoryPage .MetaInventoryPageBody {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L104-L109` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L207-L209) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L104-L109)

```diff
- .MemberCoresPage .MemberCoresPageBody {
-   margin: 0 auto;
-   max-width: max(60rem, 640px)
- }
- 
- .MemberCoresPage .MemberCoresPageBody .MemberCoresPageTitle {
+ .MetaInventoryPage .MetaInventoryPageBody .MetaInventoryPageTitle {
+   align-items: center;
+   display: flex;
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L115-L127` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L216) · [Before (L115-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L115-L127)

```diff
- .MemberCoresPage .MemberCoresPageBody .MemberCoresReturn {
-   display: flex;
-   flex-direction: column;
-   gap: .5rem;
-   text-align: center
- }
- 
- .MemberCoresPage .MemberCoresNote {
-   color: #d2d2d2;
-   font-size: max(1.1rem, 12px)
- }
- 
- .MemberCoresPage .MemberCoresPageMessage {
+ .MetaInventoryPage .MetaInventoryPageMessage {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L134` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L223) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L134)

```diff
-   min-height: 30vh;
+   min-height: 50vh;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L138` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L227) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L138)

```diff
- .MemberCoresPage .MemberCoresPageMessage .svg-inline--fa {
+ .MetaInventoryPage .MetaInventoryPageMessage .svg-inline--fa {
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L143` → after: `L232-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L232-L237) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L143)

```diff
- .MemberCoresPage .MemberCoresPageMessage .MemberCoresPageMessageText {
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageEmptyIcon {
+   height: 6rem;
+   width: 6rem
+ }
+ 
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageText {
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L147` → after: `L241-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L241-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L241-L280) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L147)

```diff
- .MemberCoresPage .MemberCoresSummary {
+ .MetaInventoryPage .MetaInventoryPageMessage .MetaInventoryPageMessageNote {
+   color: #d2d2d2;
+   font-size: 1.1rem;
+   max-width: 30rem
+ }
+ 
+ .MetaInventoryPage .MetaInventorySections {
+   display: flex;
+   flex-direction: column;
+   gap: 1.5rem
+ }
+ 
+ .MetaInventoryPage .MetaInventorySection {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L157` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L290) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L157)

```diff
-   .MemberCoresPage .MemberCoresSummary {
+   .MetaInventoryItem {
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L162-L247` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L295) · [Before (L162-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L162-L247)

```diff
- .MemberCoresPage .MemberCoresSummary {
-   flex-wrap: wrap;
-   gap: 1rem;
-   justify-content: space-between
- }
- 
- .MemberCoresPage .MemberCoresSummary .MemberCoresCount {
-   align-items: baseline;
-   display: flex;
-   font-size: max(1.4rem, 13px);
-   gap: .5rem
- }
- 
- .MemberCoresPage .MemberCoresSummary .MemberCoresCount .MemberCoresCountFree {
-   align-items: baseline;
-   color: #ffb914;
- ... (70 more removed lines; see GitHub link above)
+ .MetaInventoryItem {
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L249-L456` → after: `L297-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L297-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L297-L305) · [Before (L249-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L249-L456)

```diff
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
- }
- 
- @media(hover:hover) {
-   .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan:not(:disabled):hover {
-     background-color: #394980
-   }
- }
- 
- ... (192 more removed lines; see GitHub link above)
+   position: relative
+ }
+ 
+ .MetaInventoryItem .MetaInventoryItemNew {
+   background: linear-gradient(125deg, #14924c, #1dd06d);
+   font-size: .95rem;
+   font-weight: 700;
+   left: -.6rem;
+   padding: .05rem .5rem;
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L458-L471` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L307) · [Before (L458-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L458-L471)

```diff
-   right: 0
- }
- 
- .MemberCoresGameTiles .MemberCoresGameTileName {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   color: #f6f6f6;
-   display: -webkit-box;
-   font-size: 1.4rem;
-   font-weight: 800;
-   overflow-wrap: anywhere;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-overflow: ellipsis;
+   top: -.6rem;
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L556-L729` → after: `L312-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L312-L314) · [Before (L556-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L556-L729)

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
-   left: 0;
-   position: absolute;
-   top: 0;
-   width: 100%
- }
- 
- .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
- ... (158 more removed lines; see GitHub link above)
+ .MetaInventoryItem .MetaInventoryItemText {
+   display: flex;
+   flex: 1 1 8rem;
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L736` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L321) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L736)

```diff
- .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationName {
+ .MetaInventoryItem .MetaInventoryItemText .MetaInventoryItemTitle {
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L740-L741` → after: `L325-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L325-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L325-L340) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L740-L741)

```diff
- .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationGameName,
- .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationStatus {
+ .MetaInventoryItem .MetaInventoryItemActionSlot {
+   display: flex;
+   flex-shrink: 0
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MetaInventoryItem .MetaInventoryItemActionSlot {
+     margin-left: auto
+   }
+ }
+ 
+ .MetaInventoryItem .MetaInventoryItemAction {
+   font-size: 1.2rem
+ }
+ 
+ .MetaInventoryItemDetail {
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L746` → after: `L345-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L345-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L345-L490) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L746)

```diff
- .MemberCoreDelegation .MemberCoreDelegationText .MemberCoreDelegationError {
+ .MetaInventoryProfileRow {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem;
+   max-width: 50rem
+ }
+ 
+ .MetaInventoryProfileRow .MetaInventoryProfileRowTitle {
+   align-items: center;
+   display: flex;
+   font-size: 1.25rem;
+   gap: .5rem;
+   margin: 0
+ }
+ 
+ .MetaInventoryProfileRow .MetaInventoryProfileRowLink {
+ ... (130 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L751-L766` → after: `L495-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L495-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L495-L561) · [Before (L751-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L751-L766)

```diff
- .MemberCoreDelegation .MemberCoreDelegationActions {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .6rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MemberCoreDelegation .MemberCoreDelegationActions {
-     width: 100%
-   }
- }
- 
- .MemberCoreDelegation .MemberCoreDelegationActions .MemberCoreDelegationButton {
-   align-items: center;
-   display: flex;
-   font-size: max(1rem, 12px);
+ .MetaInventoryOwnedTag {
+   align-items: center;
+   background: #2e80ee;
+   color: #fff;
+   display: inline-flex;
+   font-size: .75rem;
+   gap: .25rem;
+   padding: .05rem .35rem;
+   white-space: nowrap
+ }
+ 
+ .MetaInventoryAddedLine,
+ .MetaInventoryOwnedLine {
+   align-items: center;
+   color: #82b3f5;
+   display: flex;
+ ... (51 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/181.css` (Changed code · before: `L770-L787` → after: `L565-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fd975dea99a17d36d7f8c0dc90d7b6de287d034d686da2c766955860b04e71b0) · [After (L565-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/181.css#L565-L604) · [Before (L770-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/181.css#L770-L787)

```diff
- @media(pointer:coarse) {
-   .MemberCoreDelegation .MemberCoreDelegationActions .MemberCoreDelegationButton {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- }
- 
- .MemberCoreDelegation .MemberCoreDevButton {
-   align-items: center;
-   display: flex;
-   flex-direction: column
- }
- 
- .MemberCoreDelegation .MemberCoreDevButton .MemberCoreDevButtonNote {
-   color: #d2d2d2;
- ... (2 more removed lines; see GitHub link above)
+ .tooltip-container.TutorialStep .TutorialStepButtons .TutorialStepButton {
+   font-size: .9rem
+ }
+ 
+ .tooltip-container.TutorialStep .TutorialStepButtons .TutorialStepButton .ButtonBody {
+   padding: .35rem .8rem
+ }
+ 
+ .TutorialCentreBackdrop,
+ .TutorialSpotlightBackdrop {
+   background-color: rgba(23, 29, 51, .6);
+   position: fixed;
+   z-index: 3999
+ }
+ 
+ .TutorialCentreBackdrop {
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/184.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/184.css` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9)

#### 1. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L100` → after: `L203-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L203-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L203-L221) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L100)

```diff
- .PlayerProfileFriendsFeed {
+ .FriendsFeedFilter {
+   flex-shrink: 0;
+   position: relative
+ }
+ 
+ @media(pointer:coarse) {
+   .FriendsFeedFilter:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     position: absolute
+   }
+ }
+ 
+ .FriendsFeedFilter .FriendsFeedFilterCaret {
+   margin-left: .5em
+ }
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L104-L115` → after: `L239-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L239-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L239-L277) · [Before (L104-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L104-L115)

```diff
-   max-width: 50rem
- }
- 
- .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedMore {
-   align-self: flex-start
- }
- 
- .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedSeeAll {
-   align-self: flex-start;
-   color: #82b3f5;
-   font-size: .9rem;
-   margin-top: -.35rem;
+   min-height: 2.75rem;
+   padding: .5rem 1rem;
+   white-space: nowrap
+ }
+ 
+ @media(hover:hover) {
+   .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry:hover {
+     background-color: #3c4b68;
+     color: #ffb914
+   }
+ }
+ 
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry.pad-focused {
+   background-color: #3c4b68;
+   color: #ffb914
+ }
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L117-L177` → after: `L279-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L279-L286) · [Before (L117-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L117-L177)

```diff
-   text-decoration: none
- }
- 
- @media(pointer:coarse) {
-   .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedSeeAll {
-     box-sizing: border-box;
-     line-height: 1.25;
-     margin-top: -.75rem;
-     min-height: 44px;
-     min-width: 44px;
-     padding-bottom: max(0px, 44px - .75rem - 1.25em);
-     padding-top: .75rem
-   }
- }
- 
- @media(hover:hover) {
- ... (45 more removed lines; see GitHub link above)
+   transition: background-color .15s;
+   width: 1.375rem
+ }
+ 
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterTick input {
+   cursor: pointer;
+   height: 100%;
+   inset: 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L179-L228` → after: `L288-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L288-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L288-L312) · [Before (L179-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L179-L228)

```diff
-   padding: 0
- }
- 
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow {
-   align-content: center;
-   align-items: flex-start;
-   border-top: 1px solid hsla(0, 0%, 96%, .1);
-   box-sizing: border-box;
-   column-gap: .6rem;
-   display: flex;
-   flex-wrap: wrap;
-   min-height: 2.5rem;
-   padding: .2375rem 0
- }
- 
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow:first-child {
- ... (34 more removed lines; see GitHub link above)
+   opacity: 0;
+   position: absolute;
+   width: 100%;
+   z-index: 1
+ }
+ 
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterTick .FriendsFeedFilterTickMark {
+   visibility: hidden
+ }
+ 
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterTick.FriendsFeedFilterTickChecked {
+   background-color: #2e80ee
+ }
+ 
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterTick.FriendsFeedFilterTickChecked .FriendsFeedFilterTickMark {
+   visibility: visible
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L233` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L317) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L233)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-played {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-played {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L237` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L321) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L237)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-achievements {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-achievements {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L241` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L325) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L241)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-published {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-published {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L245` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L329) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L245)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-streakMilestone {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-streakMilestone {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/184.css` (Changed code · before: `L249` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-11b334cacfc3dcf1b7846d842e98c699fef65fbc8ae7beaaf8b1603b699949e9) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/184.css#L333) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/184.css#L249)

```diff
- .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowKind.PlayerProfileFriendsFeedRowKind-streakLost {
+ .FriendsFeedFilter .FriendsFeedFilterMenu .FriendsFeedFilterEntry .FriendsFeedFilterKind.FriendsFeedFilterKind-streakLost {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/185.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/185.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28)

#### 1. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L1` → after: `L1-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L1-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L1-L100) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L1)

```diff
- .ProfileMatchList {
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

#### 2. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L8-L12` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L107-L111) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L8-L12)

```diff
- .ProfileMatchList .ProfileMatchListTitle {
-   font-size: 1.25rem
- }
- 
- .ProfileMatchList .ProfileMatchListSeeMore {
+ .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedMore {
+   align-self: flex-start
+ }
+ 
+ .PlayerProfileFriendsFeed .PlayerProfileFriendsFeedSeeAll {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L21-L851` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L312) · [Before (L21-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L21-L851)

```diff
-   font-size: .95rem;
-   letter-spacing: inherit;
-   line-height: inherit;
-   margin: 0;
-   padding: 0;
-   text-align: inherit;
-   text-shadow: inherit;
-   text-transform: inherit
- }
- 
- @media(pointer:coarse) {
-   .ProfileMatchList .ProfileMatchListSeeMore {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
- ... (815 more removed lines; see GitHub link above)
+   font-weight: 800;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L858-L859` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L319) · [Before (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L858-L859)

```diff
-   -webkit-text-decoration: underline dotted;
-   text-decoration: underline dotted;
+   text-decoration: underline;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L861-L866` → after: `L321-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L321-L325) · [Before (L861-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L861-L866)

```diff
-   text-transform: inherit;
-   text-underline-offset: .2em
- }
- 
- @media(pointer:coarse) {
-   .PotgTerm:before {
+   text-transform: inherit
+ }
+ 
+ @media(pointer:coarse) {
+   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowText .PlayerProfileFriendsFeedAchievementMore:before {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L868` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L327) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L868)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: max(-1*0.75rem, min(0px, (100% - 44px)/2)) max(.5em/-2, min(0px, (100% - 44px)/2)) max(-1*0.75rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * .75rem, min(0px, (100% - 44px)/2))));
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L873-L983` → after: `L332-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L332-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L332-L368) · [Before (L873-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L873-L983)

```diff
- .PotgTerm:focus-visible {
-   outline: 2px solid #ffb914;
-   outline-offset: 2px
- }
- 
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
- ... (95 more removed lines; see GitHub link above)
+ @media(hover:hover) {
+   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowText .PlayerProfileFriendsFeedAchievementMore:hover {
+     color: #fff
+   }
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowText .PlayerProfileFriendsFeedAchievementMore.pad-focused {
+   color: #fff
+ }
+ 
+ @media(hover:none) {
+   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowText .PlayerProfileFriendsFeedAchievementMore:active {
+     color: #fff
+   }
+ }
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L986-L1012` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L371-L376) · [Before (L986-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L986-L1012)

```diff
-   isolation: isolate;
-   min-height: 100%
- }
- 
- .MatchListPage .MatchListPageBackground {
-   background-color: #1d2540;
-   inset: 0;
-   overflow: hidden;
-   pointer-events: none;
-   position: absolute;
-   z-index: -1
- }
- 
- .MatchListPage .MatchListPageBackground .MatchListPageBackgroundTexture {
-   -ms-interpolation-mode: nearest-neighbor;
-   background-position: 50%;
- ... (11 more removed lines; see GitHub link above)
+   list-style: none;
+   margin: 0;
+   padding: 0 0 .6rem 4.725rem
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L1015-L1025` → after: `L379-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L379-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L379-L430) · [Before (L1015-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L1015-L1025)

```diff
-   padding: .6rem .75rem
- }
- 
- .MatchListPage .MatchListPageHeader .BackButton {
-   font-size: 1.5rem;
-   padding-left: .3rem;
-   position: relative
- }
- 
- @media(pointer:coarse) {
-   .MatchListPage .MatchListPageHeader .BackButton:before {
+   gap: .6rem
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem .AchievementIcon {
+   flex-shrink: 0;
+   font-size: .8rem
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem .PlayerProfileFriendsFeedRowKind {
+   font-size: 1.3rem;
+   height: auto;
+   width: 2rem
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementItem .PlayerProfileFriendsFeedRowAchievementText {
+   display: flex;
+ ... (36 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L1027` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L432) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L1027)

```diff
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
+     inset: max(-1*1rem, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2) max(-1*0.75rem, min(min(0px, (100% - 44px)/2), 100% - 44px - max(-1 * 1rem, min(0px, (100% - 44px)/2))));
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/185.css` (Changed code · before: `L1032-L1071` → after: `L437-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-204b4817f333d1bd12e257cdd40f3262b9e3b798a5c337cd5305870782426b28) · [After (L437-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/185.css#L437-L473) · [Before (L1032-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/185.css#L1032-L1071)

```diff
- .MatchListPage .MatchListPageBody {
-   align-self: center;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1.5rem;
-   max-width: 50rem;
-   padding: 0 1.5rem 2rem;
-   width: 100%
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MatchListPage .MatchListPageBody {
-     padding: 0 .75rem 1.5rem
-   }
- }
- ... (24 more removed lines; see GitHub link above)
+ @media(hover:hover) {
+   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementMore .PlayerProfileFriendsFeedRowAchievementMoreButton:hover {
+     color: #fff
+   }
+ }
+ 
+ .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementMore .PlayerProfileFriendsFeedRowAchievementMoreButton.pad-focused {
+   color: #fff
+ }
+ 
+ @media(hover:none) {
+   .PlayerProfileFriendsFeedList .PlayerProfileFriendsFeedDay .PlayerProfileFriendsFeedRows .PlayerProfileFriendsFeedRow .PlayerProfileFriendsFeedRowAchievements .PlayerProfileFriendsFeedRowAchievementMore .PlayerProfileFriendsFeedRowAchievementMoreButton:active {
+     color: #fff
+   }
+ }
+ 
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/195.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/195.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5)

#### 1. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L1-L243` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/195.css#L1) · [Before (L1-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/195.css#L1-L243)

```diff
- .ShaderPackBrowse {
-   display: flex;
-   flex-direction: column;
-   font-weight: 700;
-   gap: .5rem;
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
- ... (227 more removed lines; see GitHub link above)
+ .AuthCallback {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L247-L249` → after: `L5-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/195.css#L5-L8) · [Before (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/195.css#L247-L249)

```diff
-   margin-top: .5rem;
-   transition: opacity .15s;
-   width: 100%
+   height: 100vh;
+   height: 100dvh;
+   justify-content: center;
+   width: 100vw
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/195.css` (Changed code · before: `L252-L260` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9794cc956c8d4e6c45421332d7ae2335e453c79bcfa264ae70a2f87a531d8ca5) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/195.css#L11-L12) · [Before (L252-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/195.css#L252-L260)

```diff
- .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseMessage {
-   align-items: center;
-   color: #adadad;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.2rem;
-   gap: 1rem;
-   padding-top: 4rem;
-   text-align: center
+ .AuthCallback .LogoLoader {
+   font-size: 14rem
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/196.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/196.css` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52)

#### 1. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L1)

```diff
- .ShaderPackInformation {
+ .ShaderPackBrowse {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L9` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L10) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L9)

```diff
- .ShaderPackInformation .BackButton {
+ .ShaderPackBrowse .BackButton {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L14-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L15-L16) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L14-L16)

```diff
- .ShaderPackInformation .ShaderPackInformationBody {
-   container: shaderPackBody/inline-size;
-   align-self: center;
+ .ShaderPackBrowse .ShaderPackBrowseHeader {
+   background-color: rgba(57, 73, 128, .4);
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L20` → after: `L20-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L20-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L20-L248) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L20)

```diff
-   max-width: max(115.5555555556vh, 50rem);
+   padding: .5rem .75rem
+ }
+ 
+ .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseHeaderRow {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: 1.2rem;
+   gap: .5rem
+ }
+ 
+ .ShaderPackBrowse .ShaderPackBrowseHeader .ShaderPackBrowseTabs {
+   display: flex;
+   gap: .5rem
+ }
+ 
+ ... (213 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L24-L28` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L252) · [Before (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L24-L28)

```diff
- .ShaderPackInformation .ShaderPackInformationBody>.ShaderPackPreviews {
-   align-self: center
- }
- 
- .ShaderPackInformation .ShaderPackInformationMessage {
+ .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseMessage {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L39` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L263) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L39)

```diff
- .ShaderPackInformation .ShaderPackInformationMessage .LogoLoaderOuter {
+ .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseMessage .LogoLoaderOuter {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L43-L45` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L267) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L43-L45)

```diff
- .ShaderPackInformation .ShaderPackInformationHeader {
-   grid-gap: .75rem;
-   align-items: center;
+ .ShaderPackBrowse .ShaderPackBrowseResults .ShaderPackBrowseGrid {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L47-L87` → after: `L269-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L269-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L269-L283) · [Before (L47-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L47-L87)

```diff
-   gap: .75rem;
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
- ... (25 more removed lines; see GitHub link above)
+   grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
+   max-width: 90rem;
+   width: 100%
+ }
+ 
+ .ShaderPackBrowse .ShaderPackBrowseResults.Loading {
+   opacity: .6;
+   pointer-events: none
+ }
+ 
+ .ShaderPackBrowse .ShaderPackBrowsePagination {
+   margin-top: 1rem
+ }
+ 
+ .ShaderPackCard {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L89-L205` → after: `L285-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L285-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L285-L314) · [Before (L89-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L89-L205)

```diff
-   height: 2.6rem;
-   padding: 0 .6rem
- }
- 
- .ShaderPackInformation .ShaderPackInformationActions .ShaderPackUse {
-   align-items: flex-end;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.2rem;
-   gap: .3rem
- }
- 
- .ShaderPackInformation .ShaderPackInformationActions .ShaderPackUse .ShaderPackUseNote {
-   color: #adadad;
-   font-size: .95rem;
-   max-width: 16rem;
- ... (101 more removed lines; see GitHub link above)
+   min-width: 0;
+   padding: .35rem
+ }
+ 
+ .ShaderPackCard .ShaderPackCardTile {
+   aspect-ratio: 3/2;
+   position: relative
+ }
+ 
+ .ShaderPackCard .ShaderPackCardTile .ShaderPackCardClip {
+   border-radius: inherit;
+   bottom: 0;
+   left: 0;
+   overflow: hidden;
+   position: absolute;
+   right: 0;
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L207-L210` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L316-L317) · [Before (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L207-L210)

```diff
-   display: flex;
-   font-size: 1rem;
-   height: 1.7rem;
-   padding: 0 .6rem;
+   display: block;
+   height: 100%;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L317-L318` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L322) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L317-L318)

```diff
- .ShaderPackPreviews .ShaderPackCompare img,
- .ShaderPackPreviews .ShaderPackPreviewMain img {
+ .ShaderPackCard .ShaderPackCardLink .ShaderPackCardImage {
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L325-L344` → after: `L329-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L329-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L329-L341) · [Before (L325-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L325-L344)

```diff
- .ShaderPackPreviews .ShaderPackPreviewMain {
-   font: inherit;
-   letter-spacing: inherit;
-   padding: 0
- }
- 
- .ShaderPackPreviews .ShaderPackPreviewMain:enabled {
-   cursor: zoom-in
- }
- 
- .ShaderPackPreviews .ShaderPackCompare {
-   --line: 0.25rem;
-   cursor: ew-resize;
-   touch-action: pan-y;
-   -webkit-user-select: none;
-   user-select: none
- ... (4 more removed lines; see GitHub link above)
+ .ShaderPackCard .ShaderPackCardLink .ShaderPackCardImage.ShaderPackCardImagePending {
+   align-items: center;
+   color: #949494;
+   display: flex;
+   font-size: 2.5rem;
+   justify-content: center
+ }
+ 
+ .ShaderPackCard .ShaderPackCardLink .ShaderPackCardText {
+   align-items: flex-start;
+   bottom: 0;
+   display: flex;
+   flex-direction: column;
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/196.css` (Changed code · before: `L350-L441` → after: `L391-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2ccd08f81994fe3f17def7ac81041b56b6ef7f864e30a7e682b2ac348bbd6c52) · [After (L391-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/196.css#L391-L408) · [Before (L350-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/196.css#L350-L441)

```diff
- .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareLine {
-   background: linear-gradient(90deg, #ff6b9d, #ffa64d, gold, #7dd87d, #6bb5ff, #c084fc, #ff6b9d) 0 0/33.3333333333% 100% repeat-x;
-   clip-path: inset(0 calc(100% - var(--split) - var(--line)/2) 0 0);
-   height: 100%;
-   pointer-events: none;
-   width: 100%
- }
- 
- .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareBaseline {
-   background-size: cover
- }
- 
- .ShaderPackPreviews .ShaderPackCompare .ShaderPackCompareNotice,
- .ShaderPackPreviews .ShaderPackCompare .ShaderPackComparePack {
-   clip-path: inset(var(--line) calc(100% - var(--split) + var(--line)/2) var(--line) 0)
- }
- ... (76 more removed lines; see GitHub link above)
+ .ShaderPackCard .ShaderPackCardStats .LikeButton {
+   pointer-events: auto
+ }
+ 
+ .ShaderPackCard .ShaderPackCardStats .LikeButton,
+ .ShaderPackCard .ShaderPackCardStats .ShaderPackCardUses {
+   box-sizing: border-box;
+   font-size: 1rem;
+   height: 1.7rem
+ }
+ 
+ .ShaderPackCard .ShaderPackCardStats .ShaderPackCardUses {
+   align-items: center;
+   background-color: rgba(29, 37, 64, .4);
+   color: #d2d2d2;
+   display: flex;
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/208.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/208.css` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779)

#### 1. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L1` → after: `L1-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L1-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L1-L7) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L1)

```diff
- .PlayerProfileAchievements {
+ .ControlsContainer {
+   margin-bottom: 2rem;
+   margin-top: 2rem
+ }
+ 
+ .ControlsContainer,
+ .ControlsContainer .ControlsSection {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L5-L22` → after: `L293-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L293-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L293-L316) · [Before (L5-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L5-L22)

```diff
-   max-width: 32rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsTitle {
-   font-size: 1.25rem;
-   margin: 0
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsLoading {
-   background-color: rgba(57, 73, 128, .4);
-   height: 2.6rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsNote {
-   color: #d2d2d2
- }
- ... (2 more removed lines; see GitHub link above)
+   justify-content: space-between
+ }
+ 
+ .HudLayoutSettings .HudElementNote {
+   align-items: center;
+   color: #d2d2d2;
+   display: flex;
+   flex-wrap: wrap;
+   font-size: 1rem;
+   gap: .5rem
+ }
+ 
+ .HudLayoutSettings .HudElementNote>span {
+   flex-basis: 100%
+ }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L25-L91` → after: `L319-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L319-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L319-L338) · [Before (L25-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L25-L91)

```diff
-   gap: .75rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .AchievementLevelChip {
-   align-self: flex-start
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsClaim {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem 1rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsClaim .PlayerProfileAchievementsClaimButton {
-   font-size: .9rem
- ... (51 more removed lines; see GitHub link above)
+   gap: .25rem;
+   padding: .25rem .5rem .25rem 1rem
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox.Child {
+   padding-left: 2.25rem
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox.Grandchild {
+   padding-left: 3.5rem
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead {
+   align-items: center;
+   display: flex;
+   gap: .5rem
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L96` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L343) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L96)

```diff
-   color: #d2d2d2;
+   color: #fff;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L99` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L348) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L99)

```diff
-   font-size: .9rem;
+   font-size: inherit;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L102` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L351-L354) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L102)

```diff
-   margin: -.35rem 0 0;
+   margin: 0;
+   min-height: 40px;
+   min-width: 0;
+   overflow-wrap: anywhere;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L110-L173` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L362-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L362-L366) · [Before (L110-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L110-L173)

```diff
- @media(hover:hover) {
- 
-   .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsMore:hover,
-   .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsSeeAll:hover {
-     color: #fff;
-     text-decoration: underline
-   }
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsMore.pad-focused,
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsSeeAll.pad-focused {
-   color: #fff;
-   text-decoration: underline
- }
- 
- @media(hover:none) {
- ... (48 more removed lines; see GitHub link above)
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowName .HudElementRowLabel {
+   min-width: 0
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowName .HudElementRowSize {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L175-L179` → after: `L368-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L368-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L368-L420) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L175-L179)

```diff
-   font-size: .85rem;
-   margin-right: .3rem
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton {
+   font-weight: 600;
+   white-space: nowrap
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowName .HudElementRowChevron {
+   color: #ffce5b;
+   display: inline-block;
+   transform: rotate(-90deg);
+   transition: transform .2s
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowName[aria-expanded=true] .HudElementRowChevron {
+   transform: none
+ }
+ 
+ .HudLayoutSettings .HudElementList .HudElementRow.SettingBox .HudElementRowHead .HudElementRowIcon {
+ ... (37 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L197-L203` → after: `L443-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L443-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L443-L460) · [Before (L197-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L197-L203)

```diff
-   .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton:hover {
-     filter: brightness(1.15)
-   }
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton.pad-focused {
-   filter: brightness(1.15)
+ 
+   .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryChevron,
+   .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryIcon,
+   .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryChevron,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryIcon,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:hover .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle {
+     color: #ffb914
+   }
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryChevron,
+ .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryIcon,
+ .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryChevron,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox.pad-focused .FeaturedSettingsEntryIcon,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L207-L264` → after: `L464-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L464-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L464-L483) · [Before (L207-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L207-L264)

```diff
-   .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton:active {
-     filter: brightness(1.15)
-   }
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton:focus-visible {
-   outline: 2px solid #fff;
-   outline-offset: 2px
- }
- 
- .PlayerProfileAchievements .PlayerProfileAchievementsBody .PlayerProfileAchievementsRecent .RecentAchievementButton {
-   align-items: center;
-   display: inline-flex;
-   justify-content: center
- }
- 
- ... (42 more removed lines; see GitHub link above)
+ 
+   .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryChevron,
+   .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryIcon,
+   .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryChevron,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryIcon,
+   .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox:active .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle {
+     color: #ffb914
+   }
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryIcon,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryIcon {
+   color: #ffce5b;
+   flex-shrink: 0;
+   font-size: 1.5rem
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L268-L269` → after: `L487-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L487-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L487-L555) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L268-L269)

```diff
-   font-size: 1rem;
-   gap: .8rem;
+   gap: .2rem
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryText .FeaturedSettingsEntryTitle {
+   color: #ffce5b;
+   font-size: 1.2rem;
+   font-weight: 700;
+   transition: color .15s
+ }
+ 
+ .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryText .FeaturedSettingsEntrySub,
+ .SettingsMenuRightInner .FeaturedSettingsEntry.SettingBox .FeaturedSettingsEntryText .FeaturedSettingsEntrySub {
+   color: #d2d2d2;
+   font-size: .85em
+ }
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L271-L290` → after: `L557-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L557-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L557-L567) · [Before (L271-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L271-L290)

```diff
-   white-space: normal
- }
- 
- .PlayerAchievementsCabinet .PlayerAchievementsCabinetLevel {
-   display: flex;
-   justify-content: center
- }
- 
- .PlayerAchievementsCabinet .PlayerAchievementsCabinetLoading {
-   background-color: rgba(57, 73, 128, .4);
-   flex: 1 1
- }
- 
- .PlayerAchievementsCabinet .PlayerAchievementsCabinetNote {
-   color: #d2d2d2
- }
- ... (4 more removed lines; see GitHub link above)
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
+   justify-content: center;
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L292-L385` → after: `L569-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L569-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L569-L681) · [Before (L292-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L292-L385)

```diff
-   overflow-x: auto;
-   overflow-y: hidden;
-   position: relative;
-   scrollbar-width: none
- }
- 
- .MenuBarTabs::-webkit-scrollbar {
-   display: none
- }
- 
- .MenuBarTabs .SegmentedToggle {
-   background: none;
-   border: none;
-   box-shadow: none;
-   gap: .4rem;
-   margin: 0 auto
- ... (78 more removed lines; see GitHub link above)
+   padding: max(8px, var(--notchTop)) max(8px, var(--notchRight)) max(8px, var(--notchBottom)) 8px
+ }
+ 
+ .HudFullScreenEditor.Upright {
+   flex-direction: column-reverse
+ }
+ 
+ .HudFullScreenEditor.Upright .HudEditorSide {
+   border-right: none;
+   border-top: 1px solid #101010;
+   flex: 1 1;
+   min-height: 0;
+   padding-left: 0;
+   width: auto
+ }
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L387-L414` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L683-L685) · [Before (L387-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L387-L414)

```diff
-   color: #ffb914;
-   display: flex;
-   font-weight: 800;
-   height: max(4rem, 48px);
-   padding: 0 2.6em 0 1em
- }
- 
- .MenuBarTabsDropdown .BloxdDropdownControl,
- .MenuBarTabsDropdown .BloxdDropdownControl:hover {
-   box-shadow: inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour), inset 0 -.3rem 0 #ffb914
- }
- 
- .MenuBarTabsDropdown .BloxdDropdownControl .Dropdown-placeholder {
-   min-width: 0;
-   width: auto
- }
- ... (12 more removed lines; see GitHub link above)
+   font-size: 16px;
+   min-height: 40px;
+   padding: 0 12px;
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L528-L534` → after: `L788-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L788-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L788-L1095) · [Before (L528-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L528-L534)

```diff
- .UnlockedAchievementIcon {
-   display: inline-flex
- }
- 
- .AchievementShowcaseBanner {
-   background: linear-gradient(#463bd9, #6d2895);
-   clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - .9rem), 0 100%);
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
+ ... (292 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L537-L546` → after: `L1098-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L1098-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L1098-L1105) · [Before (L537-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L537-L546)

```diff
-   justify-content: space-around;
-   padding: .8rem .8rem 1.6rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot {
-   align-items: center;
-   display: flex;
-   flex-direction: column;
-   font-size: 1.4rem;
-   gap: .35rem;
+   overflow: visible;
+   padding: .5rem
+ }
+ 
+ .ControlsContainer.QuickChatPhrasesSection .QuickChatPhraseRow .QuickChatPhraseInput {
+   box-sizing: border-box;
+   flex-grow: 1;
+   min-height: 44px;
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/208.css` (Changed code · before: `L548-L626` → after: `L1107-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3e37030dab25cae4cf0865a57ea957e4d3ec5a89009e0fe0572bf5aafd18779) · [After (L1107-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/208.css#L1107-L1120) · [Before (L548-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/208.css#L548-L626)

```diff
-   width: 6.5rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot .AchievementShowcaseSlotTitle {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   display: -webkit-box;
-   font-size: .8rem;
-   font-weight: 800;
-   max-width: 100%;
-   overflow-x: hidden;
-   overflow-y: hidden;
-   text-align: center;
-   text-overflow: ellipsis;
-   white-space: nowrap;
-   white-space: normal
- ... (63 more removed lines; see GitHub link above)
+   padding: 0 .75rem;
+   text-align: left
+ }
+ 
+ .ControlsContainer.QuickChatPhrasesSection .QuickChatPhraseRow .QuickChatPhraseReset {
+   flex-shrink: 0;
+   font-size: 1.2rem;
+   min-height: 44px;
+   min-width: 44px
+ }
+ 
+ .ControlsContainer.QuickChatPhrasesSection .QuickChatPhrasesResetAll {
+   align-self: flex-end
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/262.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/262.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L100-L104` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L100) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L100-L104)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
-   animation: lobbyPromoIn .28s cubic-bezier(.2, 1.4, .4, 1) both;
-   background: #171d33;
-   border: .3rem solid var(--lobbyPromoTier, #f38ab6);
-   box-shadow: .2rem .25rem 0 rgba(0, 0, 0, .32);
+ .MiddleScreenPopupBackground .MiddleScreenPopup.RankBenefitPopupPanel {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L106` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L102) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L106)

```diff
-   max-height: calc(100dvh - 2rem);
+   max-height: calc(100dvh - 5rem);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L108-L113` → after: `L104-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L104-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L104-L171) · [Before (L108-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L108-L113)

```diff
-   overflow-y: auto;
-   padding: 0
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.LobbyPromoPanel {
+   overflow-y: auto
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   max-width: min(90vw, 34rem);
+   text-align: center
+ }
+ 
+ @media(max-height:500px) {
+   .PromptGenericPopup.RankBenefitPopup {
+     max-width: min(90vw, 48rem)
+   }
+ }
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L115-L178` → after: `L173-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L173-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L173-L196) · [Before (L115-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L115-L178)

```diff
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
- }
- 
- @keyframes lobbyPromoIn {
-   0% {
-     opacity: 0;
-     transform: scale(.85)
-   }
- }
- 
- @keyframes lobbyPromoFloat {
-   50% {
-     translate: 0 -.6rem
-   }
- ... (48 more removed lines; see GitHub link above)
+     min-height: 44px
+   }
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta {
+   margin-top: max(.6rem, 12px);
+   position: relative
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeChoices {
+   margin-top: max(.6rem, 12px)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeChoices>.StoreSubscribeCta {
+   margin-top: 0
+ }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L181` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L199-L202) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L181)

```diff
-   top: .5rem;
+   text-shadow: none;
+   top: 0;
+   transform: translateY(-55%);
+   white-space: nowrap;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L185-L190` → after: `L206-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L206-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L206-L242) · [Before (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L185-L190)

```diff
- .LobbyPromo .LobbyPromoArt {
-   align-items: flex-end;
-   background: radial-gradient(ellipse 70% 55% at 50% 100%, rgba(255, 146, 43, .75) 0, rgba(231, 49, 49, .45) 45%, transparent 75%), radial-gradient(circle at 50% 40%, #450f0f 0, #111626 75%);
-   contain: layout paint;
-   display: flex;
-   flex: 0 0 45%;
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton {
+   font-size: max(1.75rem, 18px);
+   min-height: max(3.5rem, 52px)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton:not(.DisabledNewButton) {
+   box-shadow: 0 0 1rem rgba(255, 185, 20, .45), inset 0 0 0 var(--boxRimWidth) var(--boxRimColour), 0 max(0px, -1*var(--boxOffset)) 0 calc(var(--boxEdgeWidth)*-1) var(--boxStripColour), 0 max(0px, -1*var(--boxOffset)) 0 0 var(--boxEdgeColour)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton:not(.DisabledNewButton) .ButtonClip {
+   background-image: linear-gradient(180deg, #ffd572, #ffb914 45%, #ff922b)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .StoreSubscribeCta .GoldButton.GemSalientB:not(.DisabledNewButton) {
+   --boxArt: linear-gradient(180deg, #fcd373, #ffb914 45%, #ff922b);
+   --boxArtOrigin: padding-box;
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L192-L280` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L244-L247) · [Before (L192-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L192-L280)

```diff
-   min-height: 22rem;
-   overflow: hidden;
-   position: relative
- }
- 
- @keyframes spinningRays {
-   to {
-     rotate: 1turn
-   }
- }
- 
- .LobbyPromo .LobbyPromoGlow {
-   aspect-ratio: 1;
-   background: var(--spinningRays) center/100% 100%;
-   left: 50%;
-   position: absolute;
- ... (73 more removed lines; see GitHub link above)
+   margin-top: .75rem
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L284-L306` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L251-L255) · [Before (L284-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L284-L306)

```diff
- .LobbyPromo .LobbyPromoBuy .GoldButton {
-   font-size: max(1.9rem, 18px);
-   min-height: max(3.75rem, 52px)
- }
- 
- .LobbyPromo .LobbyPromoBuy .GoldButton .ButtonClip {
-   overflow: hidden;
-   position: relative
- }
- 
- @media(prefers-reduced-motion:no-preference) {
-   .LobbyPromo .LobbyPromoBuy .GoldButton .ButtonClip:after {
-     animation: lobbyPromoGlint 3s ease-in-out infinite;
-     background: linear-gradient(100deg, transparent, rgba(255, 248, 232, .6) 50%, transparent);
-     content: "";
-     inset: 0;
- ... (7 more removed lines; see GitHub link above)
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .NewButton {
+   font-size: max(1.25rem, 14px)
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .ButtonBody {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L309` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L258) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L309)

```diff
-   gap: .75rem;
+   gap: .5rem;
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L314` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L263) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L314)

```diff
- .LobbyPromo .LobbyPromoOwned {
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupSubscribe .RankBenefitPopupBuy .StoreCtaPrice {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/262.css` (Changed code · before: `L316-L385` → after: `L265-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6cR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-57a5c2c2c9d0fd810ca2f074b38c030a04ab25dbb69672b1575f541908af1a6c) · [After (L265-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/262.css#L265-L335) · [Before (L316-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/262.css#L316-L385)

```diff
-   color: #4ad98a;
-   display: inline-flex;
-   font-size: 1.6rem;
-   font-weight: 800;
-   gap: .5rem;
-   margin-top: .5rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .LobbyPromo {
-     flex-direction: column;
-     text-align: center;
-     width: 100%
-   }
- 
-   .LobbyPromo .LobbyPromoArt {
- ... (54 more removed lines; see GitHub link above)
+   display: flex;
+   gap: .5rem
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .PromptGenericPopupBody {
+   align-self: stretch
+ }
+ 
+ .PromptGenericPopup.RankBenefitPopup .RankBenefitPopupDetails {
+   color: #adadad;
+   flex-shrink: 0;
+   font-size: 1.25rem;
+   list-style: none;
+   margin: 0;
+   padding: 0
+ }
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/271.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/271.css` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L100` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/271.css#L137-L138) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/271.css#L100)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
+ .CopyTextRow {
+   align-items: center;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L102-L106` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/271.css#L140-L141) · [Before (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/271.css#L102-L106)

```diff
-   flex-direction: column;
-   max-height: 90vh;
-   max-height: 90dvh;
-   overflow: hidden;
-   position: relative
+   flex-direction: row;
+   max-width: 100%
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L109-L114` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/271.css#L144-L155) · [Before (L109-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/271.css#L109-L114)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
+ .CopyTextRow .CopyTextRowText {
+   background-color: #394980;
+   border-color: #1a2139 #6578ba #6578ba #1a2139;
+   border-style: solid;
+   border-width: .2rem;
+   font-size: 1rem;
+   margin-right: 1.5rem;
+   overflow-x: auto;
+   padding: .5rem;
+   -webkit-user-select: all;
+   user-select: all;
+   white-space: nowrap
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L117-L318` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/271.css#L158-L159) · [Before (L117-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/271.css#L117-L318)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup:has(.OnboardingShort) {
-   box-sizing: border-box;
-   max-height: 100%;
-   padding-bottom: .75rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
-   display: flex;
-   flex-direction: column;
-   max-width: 75vw;
-   min-height: 0;
-   width: 60rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
- ... (186 more removed lines; see GitHub link above)
+ .CopyTextRow .CopyTextRowButton {
+   flex-shrink: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/271.css` (Changed code · before: `L322` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-69a4f3f8284d73bc423cace7a4f63bbe8d3e74929de52b3fd3f786e88c41156f) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/271.css#L163) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/271.css#L322)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMoreOptions {
+   .CopyTextRow .CopyTextRowButton {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/273.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/273.css` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b)

#### 1. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L1-L15` → after: `L1-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L1-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L1-L100) · [Before (L1-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L1-L15)

```diff
- .SeasonPassRewardPreviewCharacter {
-   height: 100%;
-   width: 100%
- }
- 
- .SeasonPassRewardPreviewCharacter .CharCustomisationPreview {
-   height: 100%;
-   outline: none;
-   width: 100%
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview {
-   --previewStageWidth: min(80vw, 22rem);
-   --previewStageHeight: min(50vh, 24rem);
-   align-items: center;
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

#### 2. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L18-L71` → after: `L103-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L103-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L103-L117) · [Before (L18-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L18-L71)

```diff
-   gap: .75rem;
-   max-width: min(90vw, 36rem)
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader {
-   align-items: stretch;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem;
-   justify-content: center
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewHeader>span {
-   align-items: center;
-   border: 1px solid #101010;
-   display: flex;
- ... (38 more removed lines; see GitHub link above)
+   max-height: 90vh;
+   max-height: 90dvh;
+   overflow: hidden;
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
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup:has(.OnboardingShort) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L73-L167` → after: `L119-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L119-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L119-L123) · [Before (L73-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L73-L167)

```diff
-   display: flex;
-   height: var(--previewStageHeight);
-   isolation: isolate;
-   justify-content: center;
-   overflow: hidden;
-   position: relative;
-   width: var(--previewStageWidth)
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewStage:before {
-   aspect-ratio: 1;
-   background: repeating-conic-gradient(rgba(255, 206, 91, .18) 0 9deg, transparent 9deg 22deg);
-   content: "";
-   left: 50%;
-   -webkit-mask: radial-gradient(circle closest-side, #000 20%, transparent);
-   mask: radial-gradient(circle closest-side, #000 20%, transparent);
- ... (79 more removed lines; see GitHub link above)
+   max-height: 100%;
+   padding-bottom: .75rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L170-L252` → after: `L126-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L126-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L126-L144) · [Before (L170-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L170-L252)

```diff
-   gap: .35rem
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState {
-   align-items: center;
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1rem;
-   gap: .5rem;
-   text-align: center
- }
- 
- .PromptGenericPopup.SeasonPassRewardPreview .SeasonPassRewardPreviewState.SeasonPassRewardPreviewState-claimed {
-   color: #1dd06d
- }
- 
- ... (67 more removed lines; see GitHub link above)
+   max-width: 75vw;
+   min-height: 0;
+   width: 60rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding {
+     max-width: none;
+     width: 100%
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .PopupHeader {
+   margin-bottom: 1.5rem
+ }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L255-L258` → after: `L147-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L147-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L147-L233) · [Before (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L255-L258)

```diff
-   min-width: 0
- }
- 
- .SeasonGifting .SeasonGiftingStatus {
+   min-height: 0;
+   overflow-x: hidden;
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingBody::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingBody::-webkit-scrollbar-track {
+   background-color: #1d2540
+ }
+ 
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L260-L261` → after: `L235-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L235-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L235-L242) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L260-L261)

```diff
-   display: flex;
-   flex-grow: 1;
+   background: none;
+   background-color: #3c4b68;
+   border: .2rem solid transparent;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   display: flex;
+   font: inherit;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L263-L275` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L244-L245) · [Before (L263-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L263-L275)

```diff
-   min-height: 12rem
- }
- 
- .SeasonGifting .SeasonGiftingCard {
-   display: flex;
-   flex-direction: column;
-   gap: .6rem;
-   padding: .9rem 1rem
- }
- 
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle {
-   font-size: 1.05rem;
-   font-weight: 900;
+   letter-spacing: inherit;
+   line-height: inherit;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L277-L301` → after: `L247-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L247-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L247-L252) · [Before (L277-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L277-L301)

```diff
-   text-shadow: -1px -1px 0 #101010, -1px 0 0 #101010, -1px 1px 0 #101010, 0 -1px 0 #101010, 0 0 0 #101010, 0 1px 0 #101010, 1px -1px 0 #101010, 1px 0 0 #101010, 1px 1px 0 #101010
- }
- 
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa,
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle .svg-inline--fa path:only-of-type,
- .SeasonGifting .SeasonGiftingCard .SeasonGiftingCardTitle.svg-inline--fa path:only-of-type {
-   stroke: #101010;
-   vector-effect: non-scaling-stroke;
-   stroke-width: 2px;
-   stroke-linejoin: round
- }
- 
- ... (9 more removed lines; see GitHub link above)
+   min-height: 44px;
+   padding: .5rem;
+   text-align: inherit;
+   text-shadow: inherit;
+   text-transform: inherit;
+   transition: transform .15s, border-color .15s, background-color .15s
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L305-L384` → after: `L256-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L256-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L256-L278) · [Before (L305-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L305-L384)

```diff
-   .SeasonGifting .SeasonGiftingRoad:hover .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-     visibility: visible
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad.pad-focused .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-   visibility: visible
- }
- 
- @media(hover:none) {
-   .SeasonGifting .SeasonGiftingRoad:active .SeasonGiftingRoadSegment .SeasonGiftingRoadTotal {
-     visibility: visible
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadStatus {
- ... (64 more removed lines; see GitHub link above)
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

#### 10. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L390` → after: `L285-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L285-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L285-L351) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L390)

```diff
-   display: flex;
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
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L392` → after: `L353-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L353-L379) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L392)

```diff
-   flex-shrink: 0;
+   gap: 1rem;
+   min-width: 0
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingColoursLabel {
+   color: #d2d2d2;
+   font-size: 1.4rem;
+   text-align: left
+ }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L394` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L381) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L394)

```diff
-   gap: .15rem;
+   height: 3.2rem;
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L402` → after: `L389-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L389-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L389-L403) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L402)

```diff
-   width: 8.5rem
+   width: 3.2rem
+ }
+ 
+ @media(pointer:coarse) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch {
+   box-sizing: border-box;
+   cursor: pointer;
+   transition: transform .15s
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L406-L412` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L407-L413) · [Before (L406-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L406-L412)

```diff
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:hover .SeasonGiftingRoadCard {
-     background-color: #394980
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize.pad-focused .SeasonGiftingRoadCard {
-   background-color: #394980
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch:hover {
+     transform: scale(1.1)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch.pad-focused {
+   transform: scale(1.1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L416-L422` → after: `L417-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L417-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L417-L427) · [Before (L416-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L416-L422)

```diff
-   .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize:active .SeasonGiftingRoadCard {
-     background-color: #394980
-   }
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard {
-   align-items: flex-end;
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch:active {
+     transform: scale(1.1)
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingMore .OnboardingMoreColours .OnboardingColours .OnboardingSwatches .OnboardingSwatch.OnboardingSwatchSelected {
+   border: .25rem solid #ffb914
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn {
+   align-items: center;
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L424-L474` → after: `L429-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L429-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L429-L441) · [Before (L424-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L424-L474)

```diff
-   border: 2px solid #101010;
-   box-sizing: border-box;
-   display: flex;
-   height: var(--prize-card-height);
-   justify-content: center;
-   margin-bottom: .15rem;
-   position: relative;
-   width: 5.5rem
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize .SeasonGiftingRoadCard img {
-   height: 100%;
-   image-rendering: pixelated;
-   object-fit: contain;
-   object-position: bottom;
-   width: 100%
- ... (35 more removed lines; see GitHub link above)
+   display: flex;
+   flex: none;
+   font-size: 1.5rem;
+   gap: 1rem;
+   padding: .75rem 1rem;
+   text-align: left
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn.OnboardingSignInHeld {
+   visibility: hidden
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInIcon {
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L476-L628` → after: `L443-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L443-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L443-L447) · [Before (L476-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L476-L628)

```diff
-   font-size: .8rem;
-   font-weight: 800
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize.SeasonGiftingRoadPrizeUnlocked .SeasonGiftingRoadCard {
-   border-color: #ffb914
- }
- 
- .SeasonGifting .SeasonGiftingRoad .SeasonGiftingRoadPrize.SeasonGiftingRoadPrizeUnlocked .SeasonGiftingRoadAmount {
-   color: #ffce5b
- }
- 
- .SeasonGifting>.SeasonGiftingExplainer {
-   order: -1
- }
- 
- ... (137 more removed lines; see GitHub link above)
+   flex: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInText {
+   flex: 1 1 auto;
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L632-L652` → after: `L451-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L451-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L451-L472) · [Before (L632-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L632-L652)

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
-   flex-shrink: 0;
-   position: relative
- }
- 
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButton {
-   font-size: 1rem
- }
- ... (5 more removed lines; see GitHub link above)
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInButton {
+   flex: none;
+   font-size: 1.5rem
+ }
+ 
+ @media(pointer:coarse) {
+   .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingSignIn .OnboardingSignInButton {
+     min-height: 44px
+   }
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingFooter {
+   border-top: 2px solid hsla(0, 0%, 96%, .1);
+   display: flex;
+   flex: none;
+   gap: 1rem;
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L654-L660` → after: `L474-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L474-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L474-L479) · [Before (L654-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L654-L660)

```diff
-   display: flex;
-   flex-shrink: 0;
-   font-size: max(.85rem, 11px);
-   justify-content: center;
-   padding: .2em .6em;
-   position: relative;
-   white-space: nowrap
+   margin-right: auto
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding .OnboardingFooter .OnboardingPrimaryButton {
+   font-size: 1.8rem;
+   min-width: 12rem
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/273.css` (Changed code · before: `L664-L888` → after: `L483-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00bR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8b89cc4bba199f8dbfddd0e2840f5da7500e1f4e944ef3661c0418284be4e00b) · [After (L483-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/273.css#L483-L505) · [Before (L664-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/273.css#L664-L888)

```diff
- 
-   .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift:before,
-   .SeasonPassHyperUpsell .SeasonPassHyperUpsellGift:before,
-   .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) max(12px/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
- }
- 
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellButtonTierGift,
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellTierGift {
-   font-size: max(.75rem, 10px)
- }
- 
- .SeasonPassHyperUpsell .SeasonPassHyperUpsellGiftTextShort {
- ... (209 more removed lines; see GitHub link above)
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
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.OnboardingPopup .Onboarding.OnboardingShort .OnboardingFooter {
+   margin-top: .5rem;
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/274.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/274.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bcad20969c049310f47ab317d6bdc6ae89c3d512d9342e3dbd037dd47daaa0d8)

#### 1. `bundles/preprod.bloxd.io/chunks/css/274.css` (Changed code · before: `L100-L321` → after: `L784-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bcad20969c049310f47ab317d6bdc6ae89c3d512d9342e3dbd037dd47daaa0d8R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bcad20969c049310f47ab317d6bdc6ae89c3d512d9342e3dbd037dd47daaa0d8) · [After (L784-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/274.css#L784-L796) · [Before (L100-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/274.css#L100-L321)

```diff
- .GameBackgroundScreen.GemsBoughtScreen {
-   z-index: 22
- }
- 
- .GemsBought {
-   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-100 -100 200 200%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%270.15%27 stop-color=%27rgb%28147,141,233%29%27  … [truncated]
-   --pileGlow: rgba(243, 138, 182, .18);
-   --ring: #6b62e1;
-   color: #fff;
-   inset: 0;
-   overflow: hidden;
-   position: fixed;
-   text-align: center;
-   -webkit-user-select: none;
-   user-select: none
- }
- ... (206 more removed lines; see GitHub link above)
+ .CharCustomisationPiecePanel {
+   align-items: center;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: .5rem;
+   max-height: 100%;
+   padding: .5rem
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelIcon {
+   color: #ffb914;
+   flex-shrink: 0;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/274.css` (Changed code · before: `L325-L333` → after: `L800-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bcad20969c049310f47ab317d6bdc6ae89c3d512d9342e3dbd037dd47daaa0d8R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bcad20969c049310f47ab317d6bdc6ae89c3d512d9342e3dbd037dd47daaa0d8) · [After (L800-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/274.css#L800-L827) · [Before (L325-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/274.css#L325-L333)

```diff
- .GemsBought.GemsBoughtOwnWallet.GemsBought_exit .GemsBoughtWallet,
- .GemsBought.GemsBoughtOwnWallet.GemsBought_fly .GemsBoughtWallet {
-   opacity: 1;
-   transition: opacity .15s ease-out
- }
- 
- .GemsBought .GemsBoughtTap {
-   background: none;
-   border: none;
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours {
+   display: flex;
+   flex-direction: column;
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
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/274.css` (Changed code · before: `L335-L623` → after: `L829-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bcad20969c049310f47ab317d6bdc6ae89c3d512d9342e3dbd037dd47daaa0d8R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bcad20969c049310f47ab317d6bdc6ae89c3d512d9342e3dbd037dd47daaa0d8) · [After (L829-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/274.css#L829-L854) · [Before (L335-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/274.css#L335-L623)

```diff
-   inset: 0;
-   position: absolute
- }
- 
- .GemsBought.GemsBought_exit .GemsBoughtRays,
- .GemsBought.GemsBought_fly .GemsBoughtRays,
- .GemsBought.GemsBought_load .GemsBoughtRays,
- .GemsBought.GemsBought_show .GemsBoughtRays {
-   animation: gemsBoughtRaysTurn 2.4s cubic-bezier(.2, .9, .3, 1) both;
-   opacity: 1
- }
- 
- .GemsBought.GemsBought_exit .GemsBoughtRing,
- .GemsBought.GemsBought_fly .GemsBoughtRing,
- .GemsBought.GemsBought_load .GemsBoughtRing,
- .GemsBought.GemsBought_show .GemsBoughtRing {
- ... (273 more removed lines; see GitHub link above)
+   flex-shrink: 0;
+   height: 2.6rem;
+   padding: 0;
+   transition: transform .15s;
+   width: 2.6rem
+ }
+ 
+ @media(hover:hover) {
+   .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption:hover {
+     transform: scale(1.1)
+   }
+ }
+ 
+ .CharCustomisationPiecePanel .CharCustomisationPiecePanelColours .CosmeticColorOption.pad-focused {
+   transform: scale(1.1)
+ }
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/276.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/276.css` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L1-L5` → after: `L1-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L1-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L1-L107) · [Before (L1-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L1-L5)

```diff
- .GameBackgroundScreen.GiftOpeningScreen {
-   z-index: 17
- }
- 
- .GiftOpening {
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
+ ... (91 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L9-L14` → after: `L111-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L111-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L111-L132) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L9-L14)

```diff
-   position: fixed
- }
- 
- .GiftOpening .GiftOpeningBackdrop {
-   animation: fadeIn .3s ease-out;
-   background: radial-gradient(circle at 50% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%);
+   position: fixed;
+   text-align: center;
+   -webkit-user-select: none;
+   user-select: none
+ }
+ 
+ .GemsBought.GemsBought_tier2,
+ .GemsBought.GemsBought_tier3 {
+   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-100 -100 200 200%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%270.15%27 stop-color=%27rgb%28164,158,236%29%27  … [truncated]
+   --pileGlow: rgba(243, 138, 182, .28)
+ }
+ 
+ .GemsBought.GemsBought_tier4,
+ .GemsBought.GemsBought_tier5 {
+   --rays: url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-100 -100 200 200%27><defs><radialGradient id=%27f1%27 gradientUnits=%27userSpaceOnUse%27 cx=%270%27 cy=%270%27 r=%27100%27><stop offset=%270.15%27 stop-color=%27rgb%28255,185,20%29%27 s … [truncated]
+   --pileGlow: rgba(243, 138, 182, .4);
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L19-L61` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L137-L139) · [Before (L19-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L19-L61)

```diff
- .GiftOpening .GiftOpeningRays {
-   background: repeating-conic-gradient(from 0deg, color-mix(in srgb, var(--gift-tier) 45%, transparent) 0deg 7deg, transparent 7deg 30deg);
-   height: 90vmax;
-   left: 50%;
-   -webkit-mask-image: radial-gradient(closest-side, #000 0, rgba(0, 0, 0, .5) 42%, transparent 100%);
-   mask-image: radial-gradient(closest-side, #000 0, rgba(0, 0, 0, .5) 42%, transparent 100%);
-   opacity: 0;
-   pointer-events: none;
-   position: absolute;
-   top: 50%;
-   transition: opacity .4s ease-out;
-   translate: -50% -50%;
-   width: 90vmax
- }
- 
- .GiftOpening.GiftOpeningPhase_card .GiftOpeningRays,
- ... (27 more removed lines; see GitHub link above)
+ .GemsBought .GemsBoughtStage {
+   contain: layout;
+   height: min(46vmin, 17rem);
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L65-L70` → after: `L143-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L143-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L143-L166) · [Before (L65-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L65-L70)

```diff
-   top: 52%;
-   transform: translate(-50%, -50%);
-   width: min(62vmin, 24rem)
- }
- 
- .GiftOpening .GiftOpeningCharacter {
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
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L73-L85` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L169-L172) · [Before (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L73-L85)

```diff
-   position: absolute;
-   transform-origin: 50% 85%
- }
- 
- .GiftOpening .GiftOpeningCharacter .CharCustomisationPreview {
-   height: 100%;
-   outline: none;
-   width: 100%
- }
- 
- .GiftOpening .GiftOpeningCharacter .GiftOpeningHead {
-   aspect-ratio: 1;
-   font-size: calc(min(62vmin, 24rem)*.45/1.5);
+   position: absolute
+ }
+ 
+ .GemsBought .GemsBoughtShards {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L88-L100` → after: `L175-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L175-L181) · [Before (L88-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L88-L100)

```diff
-   top: 50%;
-   transform: translate(-50%, -50%);
-   width: 45%
- }
- 
- .GiftOpening .GiftOpeningBadge {
-   align-items: center;
-   background: radial-gradient(closest-side, color-mix(in srgb, var(--gift-tier) 60%, transparent), transparent);
-   color: #ffd572;
-   display: flex;
-   font-size: 1.6rem;
-   height: 3.2rem;
-   justify-content: center;
+   top: 50%
+ }
+ 
+ .GemsBought .GemsBoughtShard {
+   height: 1.6rem;
+   left: 0;
+   margin: -.8rem 0 0 -.8rem;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L102-L115` → after: `L183-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L183-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L183-L197) · [Before (L102-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L102-L115)

```diff
-   right: 8%;
-   top: 12%;
-   width: 3.2rem
- }
- 
- .GiftOpening .GiftOpeningBadge img,
- .GiftOpening .GiftOpeningBadge svg {
-   height: 2rem;
-   width: 2rem
- }
- 
- .GiftOpening .GiftOpeningBox {
-   bottom: 2%;
-   font-size: min(20vmin, 8rem);
+   rotate: var(--angle);
+   top: 0;
+   width: 1.6rem
+ }
+ 
+ .GemsBought .GemsBoughtShard .PremiumCurrencyIcon {
+   display: block;
+   height: 100%;
+   opacity: 0;
+   rotate: calc(var(--angle)*-1);
+   width: 100%
+ }
+ 
+ .GemsBought .GemsBoughtPileDrop {
+   bottom: 0;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L118-L133` → after: `L201-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L201-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L201-L213) · [Before (L118-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L118-L133)

```diff
-   transform: translateX(-50%)
- }
- 
- .GiftOpening .GiftOpeningBox.GiftOpeningBoxIdle .GiftBoxBody {
-   animation: giftOpeningBob 1.2s ease-in-out infinite
- }
- 
- .GiftOpening .GiftOpeningBox.GiftOpeningBoxIdle .GiftBoxSeam {
-   animation: giftOpeningSeamBreathe 1.25s ease-in-out infinite
- }
- 
- .GiftOpening .GiftOpeningBeam {
-   background: linear-gradient(to top, #fff, var(--gift-tier) 25%, transparent);
-   bottom: calc(2% + min(20vmin, 8rem)*.8);
-   filter: blur(.4rem);
-   height: 120%;
+   transform-origin: 50% 100%;
+   translate: -50% 0
+ }
+ 
+ .GemsBought .GemsBoughtPile {
+   display: block;
+   filter: drop-shadow(0 .6rem 1.2rem rgba(23, 29, 51, .6));
+   height: min(34vmin, 12rem);
+   max-width: calc(min(46vmin, 17rem)*1.6);
+   width: auto
+ }
+ 
+ .GemsBought .GemsBoughtText {
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L162` → after: `L217-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L217-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L217-L305) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L162)

```diff
-   visibility: hidden;
+   top: calc(40% + min(46vmin, 17rem)*.5 + .6rem);
+   translate: -50% 0;
+   width: min(90vw, 26rem)
+ }
+ 
+ .GemsBought .GemsBoughtTitle {
+   font-size: 1.4rem;
+   opacity: 0
+ }
+ 
+ .GemsBought .GemsBoughtAmount {
+   font-feature-settings: "tnum";
+   align-items: center;
+   color: #ffce5b;
+   display: inline-flex;
+   font-size: 3.6rem;
+ ... (73 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L166-L169` → after: `L309-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L309-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L309-L313) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L166-L169)

```diff
- .GiftOpening .GiftOpeningFlash {
-   background: #fff;
-   inset: 0;
-   opacity: 0;
+ .GemsBought .GemsBoughtWallet {
+   background: rgba(23, 29, 51, .92);
+   border: 2px solid #6b62e1;
+   opacity: .01;
+   padding: .35rem .8rem;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L171-L175` → after: `L315-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L315-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L315-L332) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L171-L175)

```diff
-   position: absolute
- }
- 
- .GiftOpening .GiftOpeningTap {
-   background: transparent;
+   position: fixed;
+   right: max(.8rem, env(safe-area-inset-right));
+   top: max(.8rem, env(safe-area-inset-top));
+   will-change: opacity
+ }
+ 
+ .GemsBought .GemsBoughtWallet .PremiumCurrencyAmountBalance {
+   font-size: 1.6rem
+ }
+ 
+ .GemsBought.GemsBoughtOwnWallet.GemsBought_exit .GemsBoughtWallet,
+ .GemsBought.GemsBoughtOwnWallet.GemsBought_fly .GemsBoughtWallet {
+   opacity: 1;
+   transition: opacity .15s ease-out
+ }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L182-L199` → after: `L339-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L339-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L339-L470) · [Before (L182-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L182-L199)

```diff
- @media(max-height:520px)and (min-aspect-ratio:4/3) {
- 
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningStage {
-     left: 34%
-   }
- 
-   .GiftOpening .GiftOpeningBackdrop {
-     background: radial-gradient(circle at 34% 58%, color-mix(in srgb, var(--gift-tier) 28%, #0d1030) 0, #070818 55%, #020208 100%)
-   }
- }
- 
- @media(max-aspect-ratio:3/4) {
- 
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningStage {
- ... (2 more removed lines; see GitHub link above)
+ .GemsBought.GemsBought_exit .GemsBoughtRays,
+ .GemsBought.GemsBought_fly .GemsBoughtRays,
+ .GemsBought.GemsBought_load .GemsBoughtRays,
+ .GemsBought.GemsBought_show .GemsBoughtRays {
+   animation: gemsBoughtRaysTurn 2.4s cubic-bezier(.2, .9, .3, 1) both;
+   opacity: 1
+ }
+ 
+ .GemsBought.GemsBought_exit .GemsBoughtRing,
+ .GemsBought.GemsBought_fly .GemsBoughtRing,
+ .GemsBought.GemsBought_load .GemsBoughtRing,
+ .GemsBought.GemsBought_show .GemsBoughtRing {
+   animation: gemsBoughtRing .6s ease-out .24s both
+ }
+ 
+ .GemsBought.GemsBought_exit .GemsBoughtRingSecond,
+ ... (116 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L204-L212` → after: `L475-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L475-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L475-L609) · [Before (L204-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L204-L212)

```diff
-   .GiftOpening .GiftOpeningBox .GiftBoxBody,
-   .GiftOpening .GiftOpeningBox .GiftBoxSeam,
-   .GiftOpening .GiftOpeningRays,
-   .GiftOpening .GiftOpeningRays:after {
-     animation: none !important
-   }
- }
- 
- @keyframes giftOpeningBob {
+   .GemsBought.GemsBought_exit *,
+   .GemsBought.GemsBought_exit .GemsBoughtBackdrop,
+   .GemsBought.GemsBought_show *,
+   .GemsBought.GemsBought_show .GemsBoughtBackdrop {
+     animation: none !important;
+     transition: none !important
+   }
+ 
+   .GemsBought.GemsBought_exit .GemsBoughtRing,
+   .GemsBought.GemsBought_exit .GemsBoughtShards,
+   .GemsBought.GemsBought_show .GemsBoughtRing,
+   .GemsBought.GemsBought_show .GemsBoughtShards {
+     opacity: 0
+   }
+ }
+ 
+ ... (119 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/276.css` (Changed code · before: `L214-L691` → after: `L611-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08fR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-f5d36c3be47840d1a58ef6b807afbf15c6e05ad54ab0fab472908ac4f27cf08f) · [After (L611-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/276.css#L611-L623) · [Before (L214-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/276.css#L214-L691)

```diff
-     transform: translateY(-3px)
-   }
- }
- 
- @keyframes giftOpeningSeamBreathe {
-   50% {
-     opacity: .18
-   }
- }
- 
- @keyframes giftOpeningRaysTurn {
-   to {
-     rotate: 50deg
-   }
- }
- 
- ... (462 more removed lines; see GitHub link above)
+     transform: translateY(3px)
+   }
+ }
+ 
+ @media(max-height:500px) {
+   .GemsBought .GemsBoughtStage {
+     top: 33%
+   }
+ 
+   .GemsBought .GemsBoughtText {
+     top: calc(33% + min(46vmin, 17rem)*.5 + .4rem)
+   }
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/279.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/279.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fcfcea38f7f256298b8b4d9278784484774944ba20734bdf53af4520c4f14c98)

#### 1. `bundles/preprod.bloxd.io/chunks/css/279.css` (Changed code · before: `L1-L3` → after: `L1-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fcfcea38f7f256298b8b4d9278784484774944ba20734bdf53af4520c4f14c98R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fcfcea38f7f256298b8b4d9278784484774944ba20734bdf53af4520c4f14c98) · [After (L1-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/279.css#L1-L843) · [Before (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/279.css#L1-L3)

```diff
- .DevPhoneTestOverlay {
-   align-items: center;
-   background-color: #1d2540;
+ .TeamRaceTeam-sun {
+   --team: #b3820e;
+   --team-light: #ffd572
+ }
+ 
+ .TeamRaceTeam-moon {
+   --team: #463bd9;
+   --team-light: #d2d2d2
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.TeamRacePopup:not(.TeamRacePopupWide) .PremiumCurrencyPurchase {
+   width: 46rem
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.PremiumCurrencyPurchasePopup.TeamRacePopupWide .PremiumCurrencyPurchase {
+   width: 56rem
+ ... (827 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/279.css` (Changed code · before: `L8-L35` → after: `L1076-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fcfcea38f7f256298b8b4d9278784484774944ba20734bdf53af4520c4f14c98R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fcfcea38f7f256298b8b4d9278784484774944ba20734bdf53af4520c4f14c98) · [After (L1076-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/279.css#L1076-L1119) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/279.css#L8-L35)

```diff
-   gap: 1.5rem;
-   inset: 0;
-   justify-content: center;
-   overflow-y: auto;
-   padding: 2rem;
-   pointer-events: all;
-   position: fixed;
-   text-align: center;
-   z-index: 25
- }
- 
- .DevPhoneTestOverlay .DevPhoneTestTitle {
-   font-size: 3rem;
-   margin: 0;
-   -webkit-user-select: none;
-   user-select: none
- ... (12 more removed lines; see GitHub link above)
+   font-size: 1.4rem;
+   gap: .4rem;
+   text-align: center
+ }
+ 
+ .PremiumCurrencyPurchase.TeamRace.TeamRacePrizeDetail .TeamRacePrizeDetailBadge {
+   align-items: center;
+   animation: newPlayerDealPop .45s cubic-bezier(.3, 1.5, .5, 1) .6s backwards;
+   background: radial-gradient(70% 90% at 15% 50%, color-mix(in srgb, #ffd572 35%, transparent), transparent 70%), linear-gradient(180deg, color-mix(in srgb, #ffd572 18%, #28335a), #171d33 100%);
+   border: 1px solid color-mix(in srgb, #ffd572 70%, transparent);
+   color: #d2d2d2;
+   display: inline-flex;
+   font-size: 1.25rem;
+   gap: .6rem;
+   padding: .3rem .8rem .3rem .4rem;
+   text-align: left
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/279.css` (Changed code · before: `L137-L168` → after: `L1221-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fcfcea38f7f256298b8b4d9278784484774944ba20734bdf53af4520c4f14c98R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fcfcea38f7f256298b8b4d9278784484774944ba20734bdf53af4520c4f14c98) · [After (L1221-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/279.css#L1221-L1333) · [Before (L137-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/279.css#L137-L168)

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
-   font-size: 1rem;
-   margin-right: 1.5rem;
-   overflow-x: auto;
-   padding: .5rem;
- ... (16 more removed lines; see GitHub link above)
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus {
+   display: flex;
+   flex-direction: column;
+   gap: .5rem
+ }
+ 
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceVersusTeams {
+   align-items: center;
+   display: flex;
+   gap: .6rem
+ }
+ 
+ .PremiumCurrencyPurchase.TeamRace .TeamRaceVersus .TeamRaceVs {
+   color: #d2d2d2;
+   flex: none;
+   font-size: 1.6rem;
+ ... (97 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/291.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/291.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9bafdc2ecc8d0bb5e5652c512cfce7a5f76ba09b87a5c26e4b6a15db4d90319)

#### 1. `bundles/preprod.bloxd.io/chunks/css/291.css` (Changed code · before: `L1` → after: `L1-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9bafdc2ecc8d0bb5e5652c512cfce7a5f76ba09b87a5c26e4b6a15db4d90319R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9bafdc2ecc8d0bb5e5652c512cfce7a5f76ba09b87a5c26e4b6a15db4d90319) · [After (L1-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/291.css#L1-L666) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/291.css#L1)

```diff
- .MobPreview {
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
+ ... (650 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/291.css` (Changed code · before: `L5-L8` → after: `L670-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9bafdc2ecc8d0bb5e5652c512cfce7a5f76ba09b87a5c26e4b6a15db4d90319R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a9bafdc2ecc8d0bb5e5652c512cfce7a5f76ba09b87a5c26e4b6a15db4d90319) · [After (L670-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/291.css#L670-L684) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/291.css#L5-L8)

```diff
- .MobPreview .MobPreviewCanvas {
-   height: 100%;
-   inset: 0;
-   outline: none;
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt img {
+   max-height: 100%;
+   max-width: 100%;
+   object-fit: contain
+ }
+ 
+ .NewPlayerDealPacks .NewPlayerDealPack .NewPlayerDealPackArt .NewPlayerDealTag {
+   --boxBackground: #ffb914;
+   color: #171d33;
+   font-size: 1rem;
+   font-weight: 900;
+   left: -.6rem;
+   letter-spacing: .02em;
+   line-height: 1.15;
+   padding: .1rem .55rem;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/294.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/294.css` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638)

#### 1. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L1-L11` → after: `L1-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L1-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/294.css#L1-L74) · [Before (L1-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/294.css#L1-L11)

```diff
- .ProfileCardAchievements {
-   align-items: center;
-   background-color: rgba(57, 73, 128, .4);
-   display: flex;
-   gap: .5rem;
-   margin: .4rem .9rem 0;
-   min-width: 0;
-   padding: .3rem .5rem
- }
- 
- .ProfileCardAchievements .ProfileCardAchievementsLevel {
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
+ ... (58 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L15-L30` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/294.css#L78) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/294.css#L15-L30)

```diff
-   font-size: .85rem;
-   gap: .3rem
- }
- 
- .ProfileCardAchievements .AchievementShowcaseBanner {
-   margin-left: auto
- }
- 
- .UnlockedAchievementIcon {
-   display: inline-flex
- }
- 
- .AchievementShowcaseBanner {
-   background: linear-gradient(#463bd9, #6d2895);
-   clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - .9rem), 0 100%);
-   display: flex;
+   font-size: 1.2rem;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L32-L37` → after: `L80-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L80-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/294.css#L80-L96) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/294.css#L32-L37)

```diff
-   justify-content: space-around;
-   padding: .8rem .8rem 1.6rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot {
-   align-items: center;
+   margin: 0
+ }
+ 
+ .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .GameAchievementsPanelTitle .svg-inline--fa {
+   color: #ffb914
+ }
+ 
+ .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .AchievementProgress {
+   flex: 1 1 auto
+ }
+ 
+ .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelHeader .GameAchievementsPanelCount {
+   color: #d2d2d2;
+   font-size: .9rem
+ }
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L40-L41` → after: `L99-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L99-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/294.css#L99-L205) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/294.css#L40-L41)

```diff
-   font-size: 1.4rem;
-   gap: .35rem;
+   gap: .35rem
+ }
+ 
+ .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow {
+   gap: .6rem;
+   padding: .45rem .6rem
+ }
+ 
+ .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow .AchievementRowIcon {
+   font-size: 1.1rem
+ }
+ 
+ .GameAchievementsPanel .GameAchievementsPanelCard .GameAchievementsPanelList .AchievementRow .AchievementRowBody {
+   gap: .15rem;
+   overflow-wrap: break-word
+ }
+ ... (91 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L43-L49` → after: `L207-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L207-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/294.css#L207-L277) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/294.css#L43-L49)

```diff
-   width: 6.5rem
- }
- 
- .AchievementShowcaseBanner .AchievementShowcaseSlot .AchievementShowcaseSlotTitle {
-   -webkit-line-clamp: 2;
-   -webkit-box-orient: vertical;
-   display: -webkit-box;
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
+ }
+ 
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/294.css` (Changed code · before: `L52-L120` → after: `L280-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8d00df947c6cd9f571ad6fd5da0108cedb76129a7460de2005412fa232d73638) · [After (L280-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/294.css#L280-L287) · [Before (L52-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/294.css#L52-L120)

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
- .AchievementShowcaseBanner .AchievementShowcaseSlot.Pickable {
-   background: none;
-   border: none;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   font: inherit;
- ... (53 more removed lines; see GitHub link above)
+   padding: 0 .4rem
+ }
+ 
+ @media(max-height:500px) {
+   .AchievementRow {
+     gap: .7rem;
+     padding: .5rem .7rem
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/295.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/295.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f)

#### 1. `bundles/preprod.bloxd.io/chunks/css/295.css` (Changed code · before: `L1-L181` → after: `L1-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7139a131b2da80612dfacf76511a564a205438bd3daaed316c739dd04db9830f) · [After (L1-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/295.css#L1-L67) · [Before (L1-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/295.css#L1-L181)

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
- ... (165 more removed lines; see GitHub link above)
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
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/325.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/325.css` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38)

#### 1. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L1-L10` → after: `L1-L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L1-L3) · [Before (L1-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L1-L10)

```diff
- .LobbyManage {
-   box-sizing: border-box;
-   display: flex;
-   flex: 1 1;
-   flex-direction: column;
-   min-height: 0;
-   overflow-y: auto;
-   padding: 2rem;
-   padding-bottom: calc(2rem + var(--notchBottom));
-   scroll-padding-bottom: var(--notchBottom)
+ .StudioHeatmap3D .StudioHeatmapMapCanvas {
+   cursor: pointer;
+   outline: none
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L13-L18` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L6-L8) · [Before (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L13-L18)

```diff
- @media(max-height:500px), (max-width:700px), (orientation:portrait) {
-   .LobbyManage {
-     padding: 1rem;
-     padding-bottom: calc(1rem + var(--notchBottom));
-     scroll-padding-bottom: var(--notchBottom)
-   }
+ .StudioHeatmap3D .StudioHeatmapMapCanvas:focus-visible {
+   outline: 2px solid #10243a;
+   outline-offset: -2px
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L21-L23` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L11-L21) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L21-L23)

```diff
- .LobbyManage {
-   align-self: center;
-   width: min(100%, 48rem)
+ .StudioHeatmap3D .StudioHeatmap3DCoordinates {
+   font-feature-settings: "tnum";
+   background-color: rgba(0, 0, 0, .6);
+   font-size: .75rem;
+   font-variant-numeric: tabular-nums;
+   left: .5rem;
+   padding: .25rem .5rem;
+   pointer-events: none;
+   position: absolute;
+   top: .5rem;
+   white-space: nowrap
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L26-L29` → after: `L24-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L24-L31) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L26-L29)

```diff
- @media(max-height:500px) {
-   .LobbyManage {
-     width: min(100%, 70rem)
-   }
+ .StudioHeatmap3D .StudioHeatmap3DGizmo {
+   background-color: rgba(0, 0, 0, .35);
+   border-radius: 50%;
+   cursor: grab;
+   position: absolute;
+   right: .5rem;
+   top: .5rem;
+   touch-action: none
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L32-L593` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L34) · [Before (L32-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L32-L593)

```diff
- .LobbyManage .LobbyManagePage {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem
- }
- 
- .LobbyManage .LobbyManagePlayers>.LobbyManageBox {
-   container: lobbyManagePlayers/inline-size;
-   position: relative;
-   z-index: 2
- }
- 
- .LobbyManage .LobbyManagePlayers>.LobbyManageBox:nth-last-child(2) {
-   z-index: 3
- }
- ... (546 more removed lines; see GitHub link above)
+ .StudioHeatmap3D .StudioHeatmap3DGizmo .StudioHeatmap3DGizmoEnd {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L597-L598` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L38-L45) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L597-L598)

```diff
- .WhitelistTickRow .WhitelistTickRowActions {
-   display: contents
+ .StudioHeatmap3D .StudioHeatmap3DCrosshair {
+   height: 14px;
+   left: 50%;
+   pointer-events: none;
+   position: absolute;
+   top: 50%;
+   transform: translate(-50%, -50%);
+   width: 14px
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L601-L607` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L48-L53) · [Before (L601-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L601-L607)

```diff
- .WhitelistTickRow .WhitelistTickRowTick {
-   align-items: center;
-   align-self: stretch;
-   cursor: pointer;
-   display: flex;
-   justify-content: center;
-   padding: 0 .5rem
+ .StudioHeatmap3D .StudioHeatmap3DCrosshair:after,
+ .StudioHeatmap3D .StudioHeatmap3DCrosshair:before {
+   background-color: #fff;
+   box-shadow: 0 0 1px rgba(0, 0, 0, .8);
+   content: "";
+   position: absolute
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L610-L615` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L56-L60) · [Before (L610-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L610-L615)

```diff
- @media(pointer:coarse) {
-   .WhitelistTickRow .WhitelistTickRowTick {
-     box-sizing: border-box;
-     min-height: 44px;
-     min-width: 44px
-   }
+ .StudioHeatmap3D .StudioHeatmap3DCrosshair:before {
+   height: 2px;
+   left: 0;
+   top: 6px;
+   width: 14px
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L618-L622` → after: `L63-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L63-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L63-L67) · [Before (L618-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L618-L622)

```diff
- .WorldSocialTiles {
-   grid-gap: .5rem;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(4, minmax(0, 1fr))
+ .StudioHeatmap3D .StudioHeatmap3DCrosshair:after {
+   height: 14px;
+   left: 6px;
+   top: 0;
+   width: 2px
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L625-L726` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L70) · [Before (L625-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L625-L726)

```diff
- @media(max-width:600px)and (orientation:portrait) {
-   .WorldSocialTiles {
-     grid-template-columns: repeat(2, minmax(0, 1fr))
-   }
- }
- 
- .WorldSocialTiles .WorldSocialTile {
-   align-items: center;
-   background: none;
-   background-color: rgba(57, 73, 128, .4);
-   border: 3px solid transparent;
-   box-sizing: content-box;
-   box-sizing: border-box;
-   color: inherit;
-   cursor: pointer;
-   display: flex;
- ... (86 more removed lines; see GitHub link above)
+ .StudioHeatmap3D .StudioHeatmap3DUnavailable {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/325.css` (Changed code · before: `L729-L730` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-883caec6f510cd3f4202cf0262fbc6db6bb0d6a2f5f7ae8b3056f1a205a62b38) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/325.css#L73-L77) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/325.css#L729-L730)

```diff
-   gap: .5rem;
-   min-height: 2.75rem
+   font-size: .85rem;
+   inset: 0;
+   justify-content: center;
+   opacity: .8;
+   position: absolute
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/326.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/326.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406)

#### 1. `bundles/preprod.bloxd.io/chunks/css/326.css` (Changed code · before: `L1-L57` → after: `L1-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406) · [After (L1-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/326.css#L1-L108) · [Before (L1-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/326.css#L1-L57)

```diff
- .StudioHeatmap3D .StudioHeatmapMapCanvas {
-   cursor: pointer;
-   outline: none
- }
- 
- .StudioHeatmap3D .StudioHeatmapMapCanvas:focus-visible {
-   outline: 2px solid #10243a;
-   outline-offset: -2px
- }
- 
- .StudioHeatmap3D .StudioHeatmap3DCoordinates {
-   font-feature-settings: "tnum";
-   background-color: rgba(0, 0, 0, .6);
-   font-size: .75rem;
-   font-variant-numeric: tabular-nums;
-   left: .5rem;
- ... (41 more removed lines; see GitHub link above)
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
+ ... (92 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/326.css` (Changed code · before: `L59-L65` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/326.css#L110-L111) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/326.css#L59-L65)

```diff
-   top: 6px;
-   width: 14px
- }
- 
- .StudioHeatmap3D .StudioHeatmap3DCrosshair:after {
-   height: 14px;
-   left: 6px;
+   pointer-events: auto;
+   position: fixed;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/326.css` (Changed code · before: `L67-L78` → after: `L113-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-66d6880113627d1b6bf2e6b38bae09de4b3f1cf558364736a0b85ff2cace4406) · [After (L113-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/326.css#L113-L217) · [Before (L67-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/326.css#L67-L78)

```diff
-   width: 2px
- }
- 
- .StudioHeatmap3D .StudioHeatmap3DUnavailable {
-   align-items: center;
-   display: flex;
-   font-size: .85rem;
-   inset: 0;
-   justify-content: center;
-   opacity: .8;
-   position: absolute
- }
+   width: 100%;
+   z-index: 12
+ }
+ 
+ .SleepingOverlay.enter {
+   opacity: 0
+ }
+ 
+ .SleepingOverlay.enter-active,
+ .SleepingOverlay.exit {
+   opacity: 1
+ }
+ 
+ .SleepingOverlay.exit-active {
+   opacity: 0
+ }
+ ... (89 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/349.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/349.css` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554)

#### 1. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L1` → after: `L1-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L1-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L1-L137) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L1)

```diff
- .AchievementCabinetView {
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
+ ... (121 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L5` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L141-L142) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L5)

```diff
-   gap: .8rem;
+   gap: 1rem;
+   max-width: max(72rem, 1000px);
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L35-L37` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L145) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L35-L37)

```diff
-   padding-bottom: calc(var(--achievementsMenuEnd, 0px) + var(--notchBottom));
-   padding-right: .4rem;
-   scroll-padding-bottom: var(--notchBottom);
+   padding: 1.5rem 2rem 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L39-L42` → after: `L147-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L147-L151) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L39-L42)

```diff
-   scrollbar-width: thin
- }
- 
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar {
+   scrollbar-width: thin;
+   width: 100%
+ }
+ 
+ .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar {
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L47` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L156) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L47)

```diff
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar-track {
+ .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-track {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L51` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L160) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L51)

```diff
- .AchievementCabinetView .AchievementCabinetShelves::-webkit-scrollbar-thumb {
+ .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-thumb {
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L56-L122` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L165) · [Before (L56-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L56-L122)

```diff
- .AchievementCabinetView .AchievementCabinetSheetSpace {
-   display: none
- }
- 
- .AchievementCabinetView .AchievementCabinetShowcase {
-   align-items: center;
-   display: flex;
-   flex-shrink: 0;
-   font-size: 1.4rem;
-   gap: .6rem
- }
- 
- .AchievementCabinetView .AchievementCabinetShowcase .AchievementCabinetShowcaseSlot {
-   -webkit-touch-callout: none;
-   align-items: center;
-   background: none;
- ... (51 more removed lines; see GitHub link above)
+ .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L126-L392` → after: `L169-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L169-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L169-L178) · [Before (L126-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L126-L392)

```diff
-   font-size: max(1.1rem, 13px);
-   font-weight: 800;
-   gap: .3rem .5rem;
-   padding-right: .6rem
- }
- 
- .AchievementCabinetView .AchievementCabinetShelf .AchievementCabinetShelfLabel .AchievementCabinetShelfCount {
-   color: #d2d2d2;
-   font-size: .85em;
-   margin-left: auto
- }
- 
- .AchievementCabinetView .AchievementCabinetShelf .AchievementCabinetShelfLabel .AchievementCabinetShelfCount.Mastered {
-   color: #1dd06d
- }
- 
- ... (251 more removed lines; see GitHub link above)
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
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L396` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L182) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L396)

```diff
-   .AchievementCabinetDetail .AchievementCabinetDetailCountsIn:before {
+   .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader .AchievementsMenuClaimAll:before {
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L403` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L189) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L403)

```diff
- .AchievementCabinetDetail .AchievementCabinetDetailCountsIn {
+ .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader .AchievementsMenuNotice {
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L405-L422` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L191) · [Before (L405-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L405-L422)

```diff
-   cursor: help;
-   font-size: .9em;
-   margin-left: .35rem;
-   position: relative
- }
- 
- .AchievementCabinetDetail .AchievementCabinetDetailCountsIn:focus-visible,
- .AchievementCabinetDetail .AchievementCabinetDetailCountsIn:hover {
-   color: #f6f6f6
- }
- 
- .AchievementCabinetDetail .AchievementProgress {
-   align-self: stretch
- }
- 
- .AchievementCabinetDetail .AchievementCabinetDetailDate,
- ... (2 more removed lines; see GitHub link above)
+   flex: 1 1 12rem;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/349.css` (Changed code · before: `L574-L1506` → after: `L196-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a80103ce005850062a2fb58a997a0f130c081079c49b98273a99200010e7a554) · [After (L196-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/349.css#L196-L209) · [Before (L574-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/349.css#L574-L1506)

```diff
-   .AchievementCabinetDetail {
-     --cabinetDetailPadding: 0.7rem;
-     flex-basis: max(17rem, 220px);
-     gap: .5rem
-   }
- 
-   .AchievementCabinetDetail .AchievementCabinetDetailHead .AchievementCabinetDetailIcon {
-     font-size: max(1.4rem, 18px)
-   }
- 
-   .AchievementCabinetDetail .AchievementCabinetDetailHead .AchievementCabinetDetailTitle {
-     font-size: max(1.3rem, 15px)
-   }
- 
-   .AchievementCabinetDetail .AchievementCabinetDetailHead .AchievementCabinetDetailSub {
-     font-size: max(.9rem, 11px)
- ... (917 more removed lines; see GitHub link above)
+   .AchievementsMenu .AchievementsMenuInner {
+     --achievementsMenuEnd: 0.6rem;
+     gap: .6rem;
+     padding: .8rem 1.2rem 0
+   }
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .AchievementsMenu .AchievementsMenuInner {
+     --achievementsMenuEnd: 0.6rem;
+     gap: .8rem;
+     padding: .9rem .75rem 0
+   }
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/350.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/350.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364)

#### 1. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L1-L8` → after: `L1-L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L1-L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/350.css#L1-L4) · [Before (L1-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/350.css#L1-L8)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- 
-   to {
-     transform: translateX(88.88889%)
-   }
+ .BloxdInformation {
+   display: flex;
+   flex-direction: column;
+   gap: 2rem
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L11-L104` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/350.css#L7) · [Before (L11-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/350.css#L11-L104)

```diff
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
- }
- 
- @keyframes fadeIn {
-   0% {
-     opacity: 0
-   }
- 
-   to {
-     opacity: 1
-   }
- }
- 
- ... (78 more removed lines; see GitHub link above)
+ .BloxdInformation .BloxdInformationSectionList {
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L106-L147` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/350.css#L9-L10) · [Before (L106-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/350.css#L106-L147)

```diff
-   flex-shrink: 0;
-   font-size: .8rem;
-   font-weight: 800;
-   height: 1.15rem;
-   justify-content: center;
-   line-height: 1;
-   min-width: 1.15rem;
-   padding: 0 .2rem;
-   text-shadow: -1px -1px 0 #2e3a66, -1px 0 0 #2e3a66, -1px 1px 0 #2e3a66, 0 -1px 0 #2e3a66, 0 0 0 #2e3a66, 0 1px 0 #2e3a66, 1px -1px 0 #2e3a66, 1px 0 0 #2e3a66, 1px 1px 0 #2e3a66
- }
- 
- .AchievementsTabCount .svg-inline--fa,
- .AchievementsTabCount.svg-inline--fa {
-   paint-order: stroke fill
- }
- 
- ... (26 more removed lines; see GitHub link above)
+   flex-wrap: wrap;
+   gap: .5rem;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L151-L153` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/350.css#L14-L21) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/350.css#L151-L153)

```diff
- .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .BloxdInformation .BloxdInformationContentWrapper {
+   text-align: justify;
+   text-justify: inter-word;
+   user-select: text;
+   -moz-user-select: text;
+   -webkit-user-select: text;
+   -ms-user-select: text;
+   white-space: pre-line
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L156-L157` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/350.css#L24-L28) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/350.css#L156-L157)

```diff
- .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-track {
-   background-color: #1d2540
+ .BloxdInformation .BloxdInformationText {
+   border-top: 1px solid #a4a4a4;
+   color: #adadad;
+   font-size: 1rem;
+   padding-top: 1rem
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L160-L162` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/350.css#L31-L33) · [Before (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/350.css#L160-L162)

```diff
- .AchievementsMenu .AchievementsMenuInner::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ .BloxdInformation .BloxdInformationHeader {
+   font-size: 3rem;
+   padding-bottom: 1rem
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/350.css` (Changed code · before: `L165-L169` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e3a86d11cffccd3a9b9714389ce0c826512e2957649b3bbe7e4bea90d419c364) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/350.css#L36-L37) · [Before (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/350.css#L165-L169)

```diff
- .AchievementsMenu .AchievementsMenuInner .AchievementsMenuHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: .6rem 1rem
+ .BloxdInformation .PrivacyPolicyLink {
+   color: #82b3f5
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/707.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/707.css` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8cdd9a9aaf93fd7e5f4a0476e3b5858a1c006c3d1107947b267728abf5d8df2a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/707.css` (Changed code · before: `L1-L3` → after: `L1-L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8cdd9a9aaf93fd7e5f4a0476e3b5858a1c006c3d1107947b267728abf5d8df2aR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8cdd9a9aaf93fd7e5f4a0476e3b5858a1c006c3d1107947b267728abf5d8df2a) · [After (L1-L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/707.css#L1-L4) · [Before (L1-L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/707.css#L1-L3)

```diff
- .WorldCodeAiExternalLink {
-   text-decoration: underline;
-   white-space: nowrap
+ .CustomTexturePackDownloaderLogoLoaderContainer {
+   align-items: center;
+   display: flex;
+   justify-content: center
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/708.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/708.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a4b45834b5d128abe3e10cd70b72ecabe4ff15609c6fe6d6409027e379ead7)

#### 1. `bundles/preprod.bloxd.io/chunks/css/708.css` (Changed code · before: `L1` → after: `L1-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a4b45834b5d128abe3e10cd70b72ecabe4ff15609c6fe6d6409027e379ead7R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a4b45834b5d128abe3e10cd70b72ecabe4ff15609c6fe6d6409027e379ead7) · [After (L1-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/708.css#L1-L32) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/708.css#L1)

```diff
- .CustomTexturePackDownloaderLogoLoaderContainer {
+ .ShaderPackPublishForm {
+   display: flex;
+   flex-direction: column;
+   gap: .75rem
+ }
+ 
+ .ShaderPackPublishForm .ShaderPackPublishIntro {
+   color: #d2d2d2;
+   font-size: 1.1rem;
+   margin: 0
+ }
+ 
+ .ShaderPackPublishForm .ShaderPackPublishSummary {
+   background-color: rgba(57, 73, 128, .4);
+   display: flex;
+   flex-direction: column;
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/708.css` (Changed code · before: `L3` → after: `L34-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a4b45834b5d128abe3e10cd70b72ecabe4ff15609c6fe6d6409027e379ead7R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a4b45834b5d128abe3e10cd70b72ecabe4ff15609c6fe6d6409027e379ead7) · [After (L34-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/708.css#L34-L256) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/708.css#L3)

```diff
-   display: flex;
+   color: #82b3f5;
+   display: flex;
+   font-size: 1.05rem;
+   gap: .5rem;
+   overflow-wrap: anywhere
+ }
+ 
+ .ShaderPackPublishForm .ShaderPackPublishNote.Ready {
+   color: #1dd06d
+ }
+ 
+ .ShaderPackPublishForm .ShaderPackPublishNote.Warning {
+   color: #ffd572
+ }
+ 
+ .ShaderPackPublishForm .ShaderPackPublishNote.Error {
+ ... (207 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/708.css` (Changed code · before: `L7-L19` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a4b45834b5d128abe3e10cd70b72ecabe4ff15609c6fe6d6409027e379ead7R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-87a4b45834b5d128abe3e10cd70b72ecabe4ff15609c6fe6d6409027e379ead7) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/708.css#L260-L263) · [Before (L7-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/css/708.css#L7-L19)

```diff
- .CustomTexturePackDownloaderLogoLoaderContainer .LogoLoader {
-   font-size: 10rem
- }
- 
- .CustomTexturePackDownloaderSubtitleText .CustomTexturePackDownloaderWarningText {
-   color: #ffd572;
-   padding-top: 1rem
- }
- 
- .CustomTexturePackDownloaderSubtitleText .CustomTexturePackDownloaderSecondaryText {
-   color: #adadad;
-   padding-top: 1rem
- }
+ .ShaderPackHelpLink {
+   color: #ffb914;
+   text-decoration: underline
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/100.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/100.js` (899 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L4)

```diff
-   9834: (kk, mk, Gk) => {
+   9864: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L6-L9)

```diff
-       A: () => Xk,
-       C: () => ek,
-       G: () => dk,
-       I: () => Mk,
+       b: () => kV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L8-L9) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L11)

```diff
-       g: () => hk,
+       e: () => eV,
+       h: () => yV,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L17-L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L18)

```diff
-       y: () => nk
+       y: () => IV,
+       z: () => MV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L84)

```diff
-   9843: (kk, mk, Gk) => {
+   9872: (VV, GV, FV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L88-L93` → after: `L87-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L87-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L87-L94) · [Before (L88-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L88-L93)

```diff
-       F: () => jk,
-       G: () => nk,
-       K: () => xk,
-       O: () => qk,
-       R: () => Rk,
-       U: () => pk,
+       H: () => fV,
+       J: () => oV,
+       L: () => tV,
+       M: () => wV,
+       P: () => YV,
+       Q: () => IV,
+       T: () => eV,
+       V: () => gV,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L98-L104` → after: `L97-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L97-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L97-L102) · [Before (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L98-L104)

```diff
-       eb: () => Uk,
-       f: () => ck,
-       fb: () => gk,
-       i: () => Ck,
-       ib: () => Jk,
-       m: () => Xk,
-       q: () => ik,
+       g: () => dV,
+       h: () => lV,
+       k: () => OV,
+       l: () => RV,
+       o: () => TV,
+       s: () => cV,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L106` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L104-L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L106)

```diff
-       x: () => Pk
+       u: () => AV,
+       v: () => MV,
+       z: () => XV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L108)

```diff
-     var Qk = Gk(745);
+     var kV = FV(472);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L118)

```diff
-       return mk ? `${ck}|meta|rot${kk}${Hk}` : 1 === kk ? ck : `${ck}|meta|rot${kk}`
+       return GV ? `${lV}|meta|rot${VV}${KV}` : 1 === VV ? lV : `${lV}|meta|rot${VV}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L122)

```diff
-       return kk.endsWith(Hk) && kk.startsWith(`${ck}|`)
+       return VV.endsWith(KV) && VV.startsWith(`${lV}|`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L166)

```diff
-       return null !== Gk ? `${kk}|meta|rot${mk}|${Gk}` : 1 === mk ? kk : `${kk}|meta|rot${mk}`
+       return null !== FV ? `${VV}|meta|rot${GV}|${FV}` : 1 === GV ? VV : `${VV}|meta|rot${GV}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L170-L171` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L170-L171) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L170-L171)

```diff
-       ik = 7 * Qk.x,
-       Ik = 4 * Qk.x
+       TV = 7 * kV.t,
+       cV = 4 * kV.t
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L173)

```diff
-   9796: (kk, mk, Gk) => {
+   9838: (VV, GV, FV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L175)

```diff
-       e: () => Qk
+       b: () => kV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L184)

```diff
-   9761: (kk, mk, Gk) => {
+   9799: (VV, GV, FV) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L186-L187` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L186) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L186-L187)

```diff
-       e: () => Mm,
-       f: () => jm,
+       c: () => XG,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L191-L192` → after: `L189-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L189-L193) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L191-L192)

```diff
-       m: () => Hm,
-       o: () => xm
+       l: () => KG,
+       n: () => IG,
+       r: () => KG,
+       v: () => fG,
+       z: () => lG
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L194-L198` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L195-L199) · [Before (L194-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L194-L198)

```diff
-     var Qk = Gk(9766);
-     if (54 == Gk.j) var hk = Gk(151);
-     var ck = Gk(9772),
-       xk = Gk(9859);
-     var Hk = Gk(9868);
+     var kV = FV(9806);
+     if (54 == FV.j) var iV = FV(162);
+     var lV = FV(9814),
+       fV = FV(9879);
+     var KV = FV(9884);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L206` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L207) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L206)

```diff
-       return `${Zk} ${kk}`
+       return `${dV} ${VV}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L210` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L211) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L210)

```diff
-       return `${jk} ${kk}`
+       return `${XV} ${VV}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L214` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L215) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L214)

```diff
-       return `${Mk} ${kk}`
+       return `${MV} ${VV}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L232-L267` → after: `L233-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L233-L248) · [Before (L232-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L232-L267)

```diff
-     var gk = Gk(9876),
-       lk = Gk(9880),
-       pk = Gk(9784);
-     var qk = Gk(9882),
-       Ck = Gk(9786),
-       Rk = Gk(6179);
- 
-     function Pk(kk, mk) {
-       let Gk = [];
-       return {
-         Vj: () => (Gk = kk(), Gk.length),
-         item: kk => {
-           mk(Gk[kk]), kk === Gk.length - 1 && (Gk = [])
-         }
-       }
-     }
- ... (20 more removed lines; see GitHub link above)
+     var gV = FV(9886),
+       YV = FV(9895),
+       wV = FV(9904),
+       oV = FV(9907),
+       OV = FV(9829),
+       tV = FV(6182),
+       qV = FV(9916),
+       AV = FV(169),
+       TV = FV(9874),
+       cV = FV(9845),
+       pV = FV(463),
+       aV = FV(3970),
+       BV = FV(9826),
+       mV = FV(9858),
+       DV = FV(6231);
+     if (54 == FV.j) var CV = FV(9924);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L271` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L252) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L271)

```diff
-         block: "Maple" === kk ? "Showcase" : `${kk} Item Pedestal`
+         block: "Maple" === VV ? "Showcase" : `${VV} Item Pedestal`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L279` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L260) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L279)

```diff
-     const Yk = ["Red", "Green", "Blue", "Yellow"].map((kk => `${kk} Present`));
+     const EV = ["Red", "Green", "Blue", "Yellow"].map((VV => `${VV} Present`));
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L300` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L281) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L300)

```diff
-       pD: [14, 8, 11],
+       fC: [14, 8, 11],
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L303` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L284) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L303)

```diff
-         tool: [...ik.ad],
+         tool: [...AV.Vc],
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L341` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L322) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L341)

```diff
-     const tk = (0, Qk.c)([
+     const WV = (0, kV.d)([
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L347` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L328) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L347)

```diff
-       Bk = [(0, pk.$b)("Maple Stairs", {
+       vV = [(0, BV.pc)("Maple Stairs", {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L354` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L335) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L354)

```diff
-       }), (0, pk.$b)("Pine Stairs", {
+       }), (0, BV.pc)("Pine Stairs", {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L361` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L342) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L361)

```diff
-       }), (0, pk.$b)("Plum Stairs", {
+       }), (0, BV.pc)("Plum Stairs", {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L368` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L349) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L368)

```diff
-       }), (0, pk.$b)("Cedar Stairs", {
+       }), (0, BV.pc)("Cedar Stairs", {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L375` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L356) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L375)

```diff
-       }), (0, pk.$b)("Aspen Stairs", {
+       }), (0, BV.pc)("Aspen Stairs", {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L382` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L363) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L382)

```diff
-       }), (0, pk.$b)("Jungle Stairs", {
+       }), (0, BV.pc)("Jungle Stairs", {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L389` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L370) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L389)

```diff
-       }), (0, pk.$b)("Palm Stairs", {
+       }), (0, BV.pc)("Palm Stairs", {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L396` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L377) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L396)

```diff
-       }), (0, pk.$b)("Pear Stairs", {
+       }), (0, BV.pc)("Pear Stairs", {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L403` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L384) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L403)

```diff
-       }), (0, pk.$b)("Cherry Stairs", {
+       }), (0, BV.pc)("Cherry Stairs", {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L410` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L391) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L410)

```diff
-       }), (0, pk.$b)("Spectral Stairs", {
+       }), (0, BV.pc)("Spectral Stairs", {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L417` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L398) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L417)

```diff
-       }), (0, pk.$b)("Mango Stairs", {
+       }), (0, BV.pc)("Mango Stairs", {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L424` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L405) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L424)

```diff
-       }), (0, pk.$b)("Messy Stone Stairs", {
+       }), (0, BV.pc)("Messy Stone Stairs", {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L431` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L412) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L431)

```diff
-       }), (0, pk.$b)("Stone Stairs", {
+       }), (0, BV.pc)("Stone Stairs", {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L438` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L419) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L438)

```diff
-       }), (0, pk.$b)("Smooth Stone Stairs", {
+       }), (0, BV.pc)("Smooth Stone Stairs", {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L445` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L426) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L445)

```diff
-       }), (0, pk.$b)("Engraved Stone Stairs", {
+       }), (0, BV.pc)("Engraved Stone Stairs", {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L452` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L433) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L452)

```diff
-       }), (0, pk.$b)("Stone Bricks Stairs", {
+       }), (0, BV.pc)("Stone Bricks Stairs", {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L459` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L440) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L459)

```diff
-       }), (0, pk.$b)("Mossy Stone Stairs", {
+       }), (0, BV.pc)("Mossy Stone Stairs", {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L466` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L447) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L466)

```diff
-       }), (0, pk.$b)("Mossy Stone Bricks Stairs", {
+       }), (0, BV.pc)("Mossy Stone Bricks Stairs", {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L473` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L454) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L473)

```diff
-       }), (0, pk.$b)("Andesite Stairs", {
+       }), (0, BV.pc)("Andesite Stairs", {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L480` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L461) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L480)

```diff
-       }), (0, pk.$b)("Smooth Andesite Stairs", {
+       }), (0, BV.pc)("Smooth Andesite Stairs", {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L487` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L468) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L487)

```diff
-       }), (0, pk.$b)("Engraved Andesite Stairs", {
+       }), (0, BV.pc)("Engraved Andesite Stairs", {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L494` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L475) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L494)

```diff
-       }), (0, pk.$b)("Andesite Bricks Stairs", {
+       }), (0, BV.pc)("Andesite Bricks Stairs", {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L501` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L482) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L501)

```diff
-       }), (0, pk.$b)("Diorite Stairs", {
+       }), (0, BV.pc)("Diorite Stairs", {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L508` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L489) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L508)

```diff
-       }), (0, pk.$b)("Smooth Diorite Stairs", {
+       }), (0, BV.pc)("Smooth Diorite Stairs", {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L515` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L496) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L515)

```diff
-       }), (0, pk.$b)("Engraved Diorite Stairs", {
+       }), (0, BV.pc)("Engraved Diorite Stairs", {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L522` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L503) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L522)

```diff
-       }), (0, pk.$b)("Diorite Bricks Stairs", {
+       }), (0, BV.pc)("Diorite Bricks Stairs", {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L529` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L510) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L529)

```diff
-       }), (0, pk.$b)("Granite Stairs", {
+       }), (0, BV.pc)("Granite Stairs", {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L536` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L517) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L536)

```diff
-       }), (0, pk.$b)("Smooth Granite Stairs", {
+       }), (0, BV.pc)("Smooth Granite Stairs", {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L543` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L524) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L543)

```diff
-       }), (0, pk.$b)("Engraved Granite Stairs", {
+       }), (0, BV.pc)("Engraved Granite Stairs", {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L550` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L531) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L550)

```diff
-       }), (0, pk.$b)("Granite Bricks Stairs", {
+       }), (0, BV.pc)("Granite Bricks Stairs", {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L557` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L538) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L557)

```diff
-       }), (0, pk.$b)("Sandstone Stairs", {
+       }), (0, BV.pc)("Sandstone Stairs", {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L564` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L545) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L564)

```diff
-       }), (0, pk.$b)("Smooth Sandstone Stairs", {
+       }), (0, BV.pc)("Smooth Sandstone Stairs", {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L571` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L552) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L571)

```diff
-       }), (0, pk.$b)("Engraved Sandstone Stairs", {
+       }), (0, BV.pc)("Engraved Sandstone Stairs", {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L578` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L559) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L578)

```diff
-       }), (0, pk.$b)("Marked Sandstone Stairs", {
+       }), (0, BV.pc)("Marked Sandstone Stairs", {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L585` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L566) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L585)

```diff
-       }), (0, pk.$b)("Sandstone Bricks Stairs", {
+       }), (0, BV.pc)("Sandstone Bricks Stairs", {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L592` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L573) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L592)

```diff
-       }), (0, pk.$b)("Red Sandstone Stairs", {
+       }), (0, BV.pc)("Red Sandstone Stairs", {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L599` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L580) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L599)

```diff
-       }), (0, pk.$b)("Smooth Red Sandstone Stairs", {
+       }), (0, BV.pc)("Smooth Red Sandstone Stairs", {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L606` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L587) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L606)

```diff
-       }), (0, pk.$b)("Engraved Red Sandstone Stairs", {
+       }), (0, BV.pc)("Engraved Red Sandstone Stairs", {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L613` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L594) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L613)

```diff
-       }), (0, pk.$b)("Marked Red Sandstone Stairs", {
+       }), (0, BV.pc)("Marked Red Sandstone Stairs", {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L620` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L601) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L620)

```diff
-       }), (0, pk.$b)("Red Sandstone Bricks Stairs", {
+       }), (0, BV.pc)("Red Sandstone Bricks Stairs", {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L627` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L608) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L627)

```diff
-       }), (0, pk.$b)("Bricks Stairs", {
+       }), (0, BV.pc)("Bricks Stairs", {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L634` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L615) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L634)

```diff
-       }), (0, pk.$b)("Ice Bricks Stairs", {
+       }), (0, BV.pc)("Ice Bricks Stairs", {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L645` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L626) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L645)

```diff
-           translationKey: `item:${(0,ik.dd)(kk)}ConcreteStairs`
+           translationKey: `item:${(0,AV.cd)(VV)}ConcreteStairs`
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L648` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L629) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L648)

```diff
-         textureInfo: `${(0,ik.ed)(kk)}_concrete`,
+         textureInfo: `${(0,AV.gd)(VV)}_concrete`,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L652` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L633) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L652)

```diff
-           colour: `$t(colour:${(0,ik.ed)(kk)})`
+           colour: `$t(colour:${(0,AV.gd)(VV)})`
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L664` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L645) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L664)

```diff
-           textureInfo: `chalk_${(0,ik.ed)(kk)}`,
+           textureInfo: `chalk_${(0,AV.gd)(VV)}`,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L669` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L650) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L669)

```diff
-           colour: `$t(colour:${(0,ik.ed)(kk)})`
+           colour: `$t(colour:${(0,AV.gd)(VV)})`
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L681` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L662) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L681)

```diff
-           textureInfo: `chalk_bricks_${(0,ik.ed)(kk)}`,
+           textureInfo: `chalk_bricks_${(0,AV.gd)(VV)}`,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1477` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L1458) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L1477)

```diff
-             "Golem Pickaxe": Ik.m
+             "Golem Pickaxe": TV.p
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1497` → after: `L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L1478) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L1497)

```diff
-             "Golem Pickaxe": Ik.m
+             "Golem Pickaxe": TV.p
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1515` → after: `L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L1496) · [Before (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L1515)

```diff
-             "Golem Pickaxe": Ik.m
+             "Golem Pickaxe": TV.p
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1519` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L1500) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L1519)

```diff
-           pD: [4, 4, 0]
+           fC: [4, 4, 0]
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1529` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L1510) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L1529)

```diff
-           pD: [0, 0, 2]
+           fC: [0, 0, 2]
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1539` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L1520) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L1539)

```diff
-           pD: [1, 3, 1]
+           fC: [1, 3, 1]
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1555` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L1536) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L1555)

```diff
-             "Golem Pickaxe": Ik.m
+             "Golem Pickaxe": TV.p
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L1561` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L1542) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L1561)

```diff
-           pD: [2, 5, 5]
+           fC: [2, 5, 5]
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2095` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2076) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2095)

```diff
-           pD: [14, 10, 4]
+           fC: [14, 10, 4]
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2121` → after: `L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2102) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2121)

```diff
-           pD: [14, 14, 14]
+           fC: [14, 14, 14]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2132-L2133` → after: `L2113-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2113-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2113-L2114) · [Before (L2132-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2132-L2133)

```diff
-           textureInfo: (0, Hk.s)(),
-           CM: !0,
+           textureInfo: (0, KV.y)(),
+           gM: !0,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2273` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2254) · [Before (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2273)

```diff
-           pD: [5, 14, 14]
+           fC: [5, 14, 14]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2286` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2267) · [Before (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2286)

```diff
-           pD: [15, 15, 13]
+           fC: [15, 15, 13]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2500` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2481) · [Before (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2500)

```diff
-         ...(0, pk.Bb)("Furnace", {
+         ...(0, BV.Jb)("Furnace", {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2504` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2485) · [Before (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2504)

```diff
-         ...(0, pk.Bb)("Workbench", {
+         ...(0, BV.Jb)("Workbench", {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2726` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2707) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2726)

```diff
-         ...(0, pk.Db)("Chest", {
+         ...(0, BV.Mb)("Chest", {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2790` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2771) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2790)

```diff
-         ...(0, pk.Bb)("Maple Ladder", {
+         ...(0, BV.Jb)("Maple Ladder", {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2803` → after: `L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2784) · [Before (L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2803)

```diff
-         ...(0, pk.Bb)("Vines", {
+         ...(0, BV.Jb)("Vines", {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L2824` → after: `L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R2805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L2805) · [Before (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L2824)

```diff
-         ...(0, pk.Bb)("Iron Ladder", {
+         ...(0, BV.Jb)("Iron Ladder", {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3441` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3422) · [Before (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3441)

```diff
-         ...(0, pk.sb)("Wheat", {
+         ...(0, BV.xb)("Wheat", {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3627` → after: `L3608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3608) · [Before (L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3627)

```diff
-         ...(0, pk.Bb)("White Bed", {
+         ...(0, BV.Jb)("White Bed", {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3640` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3621) · [Before (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3640)

```diff
-         ...(0, pk.Bb)("_White Bed Head", {
+         ...(0, BV.Jb)("_White Bed Head", {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3651` → after: `L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3632) · [Before (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3651)

```diff
-         ...(0, pk.Bb)("Orange Bed", {
+         ...(0, BV.Jb)("Orange Bed", {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3664` → after: `L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3645) · [Before (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3664)

```diff
-         ...(0, pk.Bb)("_Orange Bed Head", {
+         ...(0, BV.Jb)("_Orange Bed Head", {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3675` → after: `L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3656) · [Before (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3675)

```diff
-         ...(0, pk.Bb)("Magenta Bed", {
+         ...(0, BV.Jb)("Magenta Bed", {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3688` → after: `L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3669) · [Before (L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3688)

```diff
-         ...(0, pk.Bb)("_Magenta Bed Head", {
+         ...(0, BV.Jb)("_Magenta Bed Head", {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3699` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3680) · [Before (L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3699)

```diff
-         ...(0, pk.Bb)("Light Blue Bed", {
+         ...(0, BV.Jb)("Light Blue Bed", {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3712` → after: `L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3693) · [Before (L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3712)

```diff
-         ...(0, pk.Bb)("_Light Blue Bed Head", {
+         ...(0, BV.Jb)("_Light Blue Bed Head", {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3723` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3704) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3723)

```diff
-         ...(0, pk.Bb)("Yellow Bed", {
+         ...(0, BV.Jb)("Yellow Bed", {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3736` → after: `L3717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3717) · [Before (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3736)

```diff
-         ...(0, pk.Bb)("_Yellow Bed Head", {
+         ...(0, BV.Jb)("_Yellow Bed Head", {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3747` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3728) · [Before (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3747)

```diff
-         ...(0, pk.Bb)("Lime Bed", {
+         ...(0, BV.Jb)("Lime Bed", {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3760` → after: `L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3741) · [Before (L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3760)

```diff
-         ...(0, pk.Bb)("_Lime Bed Head", {
+         ...(0, BV.Jb)("_Lime Bed Head", {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3771` → after: `L3752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3752) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3771)

```diff
-         ...(0, pk.Bb)("Pink Bed", {
+         ...(0, BV.Jb)("Pink Bed", {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3784` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3765) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3784)

```diff
-         ...(0, pk.Bb)("_Pink Bed Head", {
+         ...(0, BV.Jb)("_Pink Bed Head", {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3795` → after: `L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3776) · [Before (L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3795)

```diff
-         ...(0, pk.Bb)("Gray Bed", {
+         ...(0, BV.Jb)("Gray Bed", {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3808` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3789) · [Before (L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3808)

```diff
-         ...(0, pk.Bb)("_Gray Bed Head", {
+         ...(0, BV.Jb)("_Gray Bed Head", {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3819` → after: `L3800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3800) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3819)

```diff
-         ...(0, pk.Bb)("Light Gray Bed", {
+         ...(0, BV.Jb)("Light Gray Bed", {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3832` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3813) · [Before (L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3832)

```diff
-         ...(0, pk.Bb)("_Light Gray Bed Head", {
+         ...(0, BV.Jb)("_Light Gray Bed Head", {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3843` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3824) · [Before (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3843)

```diff
-         ...(0, pk.Bb)("Cyan Bed", {
+         ...(0, BV.Jb)("Cyan Bed", {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3856` → after: `L3837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3837) · [Before (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3856)

```diff
-         ...(0, pk.Bb)("_Cyan Bed Head", {
+         ...(0, BV.Jb)("_Cyan Bed Head", {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3867` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3848) · [Before (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3867)

```diff
-         ...(0, pk.Bb)("Purple Bed", {
+         ...(0, BV.Jb)("Purple Bed", {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3880` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3861) · [Before (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3880)

```diff
-         ...(0, pk.Bb)("_Purple Bed Head", {
+         ...(0, BV.Jb)("_Purple Bed Head", {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3891` → after: `L3872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3872) · [Before (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3891)

```diff
-         ...(0, pk.Bb)("Blue Bed", {
+         ...(0, BV.Jb)("Blue Bed", {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3904` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3885) · [Before (L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3904)

```diff
-         ...(0, pk.Bb)("_Blue Bed Head", {
+         ...(0, BV.Jb)("_Blue Bed Head", {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3915` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3896) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3915)

```diff
-         ...(0, pk.Bb)("Brown Bed", {
+         ...(0, BV.Jb)("Brown Bed", {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3928` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3909) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3928)

```diff
-         ...(0, pk.Bb)("_Brown Bed Head", {
+         ...(0, BV.Jb)("_Brown Bed Head", {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3939` → after: `L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3920) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3939)

```diff
-         ...(0, pk.Bb)("Green Bed", {
+         ...(0, BV.Jb)("Green Bed", {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3952` → after: `L3933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3933) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3952)

```diff
-         ...(0, pk.Bb)("_Green Bed Head", {
+         ...(0, BV.Jb)("_Green Bed Head", {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3963` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3944) · [Before (L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3963)

```diff
-         ...(0, pk.Bb)("Red Bed", {
+         ...(0, BV.Jb)("Red Bed", {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3976` → after: `L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3957) · [Before (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3976)

```diff
-         ...(0, pk.Bb)("_Red Bed Head", {
+         ...(0, BV.Jb)("_Red Bed Head", {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L3987` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3968) · [Before (L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L3987)

```diff
-         ...(0, pk.Bb)("Black Bed", {
+         ...(0, BV.Jb)("Black Bed", {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4000` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L3981) · [Before (L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L4000)

```diff
-         ...(0, pk.Bb)("_Black Bed Head", {
+         ...(0, BV.Jb)("_Black Bed Head", {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4034` → after: `L4015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L4015) · [Before (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L4034)

```diff
-             "Golem Pickaxe": Ik.m
+             "Golem Pickaxe": TV.p
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4040` → after: `L4021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L4021) · [Before (L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L4040)

```diff
-           pD: [6, 6, 6]
+           fC: [6, 6, 6]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4042` → after: `L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L4023) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L4042)

```diff
-         ...(0, pk.Db)("Moonstone Chest", {
+         ...(0, BV.Mb)("Moonstone Chest", {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L4074` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L4055) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L4074)

```diff
-           pD: [9, 3, 1]
+           fC: [9, 3, 1]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5155` → after: `L5136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5136) · [Before (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5155)

```diff
-         ...(0, pk.Fb)("Fallen Maple Leaves", {
+         ...(0, BV.Pb)("Fallen Maple Leaves", {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5167` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5148) · [Before (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5167)

```diff
-         ...(0, pk.Fb)("Maple Slab", {
+         ...(0, BV.Pb)("Maple Slab", {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5179` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5160) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5179)

```diff
-         ...(0, pk.Fb)("Pine Slab", {
+         ...(0, BV.Pb)("Pine Slab", {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5191` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5172) · [Before (L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5191)

```diff
-         ...(0, pk.Fb)("Plum Slab", {
+         ...(0, BV.Pb)("Plum Slab", {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5203` → after: `L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5184) · [Before (L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5203)

```diff
-         ...(0, pk.Fb)("Cedar Slab", {
+         ...(0, BV.Pb)("Cedar Slab", {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5215` → after: `L5196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5196) · [Before (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5215)

```diff
-         ...(0, pk.Fb)("Aspen Slab", {
+         ...(0, BV.Pb)("Aspen Slab", {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5227` → after: `L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5208) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5227)

```diff
-         ...(0, pk.Fb)("Jungle Slab", {
+         ...(0, BV.Pb)("Jungle Slab", {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5239` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5220) · [Before (L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5239)

```diff
-         ...(0, pk.Fb)("Palm Slab", {
+         ...(0, BV.Pb)("Palm Slab", {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5251` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5232) · [Before (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5251)

```diff
-         ...(0, pk.Fb)("Dirt Slab", {
+         ...(0, BV.Pb)("Dirt Slab", {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5263` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5244) · [Before (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5263)

```diff
-         ...(0, pk.Fb)("Grass Slab", {
+         ...(0, BV.Pb)("Grass Slab", {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5275` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5256) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5275)

```diff
-         ...(0, pk.Fb)("Messy Stone Slab", {
+         ...(0, BV.Pb)("Messy Stone Slab", {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5287` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5268) · [Before (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5287)

```diff
-         ...(0, pk.Fb)("Stone Slab", {
+         ...(0, BV.Pb)("Stone Slab", {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5299` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5280) · [Before (L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5299)

```diff
-         ...(0, pk.Fb)("Smooth Stone Slab", {
+         ...(0, BV.Pb)("Smooth Stone Slab", {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5311` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5292) · [Before (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5311)

```diff
-         ...(0, pk.Fb)("Engraved Stone Slab", {
+         ...(0, BV.Pb)("Engraved Stone Slab", {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5323` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5304) · [Before (L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5323)

```diff
-         ...(0, pk.Fb)("Stone Bricks Slab", {
+         ...(0, BV.Pb)("Stone Bricks Slab", {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5335` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5316) · [Before (L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5335)

```diff
-         ...(0, pk.Fb)("Mossy Stone Slab", {
+         ...(0, BV.Pb)("Mossy Stone Slab", {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5347` → after: `L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5328) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5347)

```diff
-         ...(0, pk.Fb)("Mossy Stone Bricks Slab", {
+         ...(0, BV.Pb)("Mossy Stone Bricks Slab", {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5359` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5340) · [Before (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5359)

```diff
-         ...(0, pk.Fb)("Andesite Slab", {
+         ...(0, BV.Pb)("Andesite Slab", {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5371` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5352) · [Before (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5371)

```diff
-         ...(0, pk.Fb)("Smooth Andesite Slab", {
+         ...(0, BV.Pb)("Smooth Andesite Slab", {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5383` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5364) · [Before (L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5383)

```diff
-         ...(0, pk.Fb)("Engraved Andesite Slab", {
+         ...(0, BV.Pb)("Engraved Andesite Slab", {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5395` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5376) · [Before (L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5395)

```diff
-         ...(0, pk.Fb)("Andesite Bricks Slab", {
+         ...(0, BV.Pb)("Andesite Bricks Slab", {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5407` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5388) · [Before (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5407)

```diff
-         ...(0, pk.Fb)("Diorite Slab", {
+         ...(0, BV.Pb)("Diorite Slab", {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5419` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5400) · [Before (L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5419)

```diff
-         ...(0, pk.Fb)("Smooth Diorite Slab", {
+         ...(0, BV.Pb)("Smooth Diorite Slab", {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5431` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5412) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5431)

```diff
-         ...(0, pk.Fb)("Engraved Diorite Slab", {
+         ...(0, BV.Pb)("Engraved Diorite Slab", {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5443` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5424) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5443)

```diff
-         ...(0, pk.Fb)("Diorite Bricks Slab", {
+         ...(0, BV.Pb)("Diorite Bricks Slab", {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5455` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5436) · [Before (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5455)

```diff
-         ...(0, pk.Fb)("Granite Slab", {
+         ...(0, BV.Pb)("Granite Slab", {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/100.js` (Changed code · before: `L5467` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4186bb827ca59f06b6f93259c68fb30f732fd944...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e394b9a31c58f773482e6a42ba7154c75510aece1fb2911d87819a0ce44a1dd3) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/100.js#L5448) · [Before (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4186bb827ca59f06b6f93259c68fb30f732fd944/bundles/preprod.bloxd.io/chunks/js/100.js#L5467)

```diff
-         ...(0, pk.Fb)("Smooth Granite Slab", {
+         ...(0, BV.Pb)("Smooth Granite Slab", {
```
